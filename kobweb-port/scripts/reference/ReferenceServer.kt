@file:OptIn(ExperimentalTestApi::class, InternalComposeUiApi::class, InternalTestApi::class)

package reference

import androidx.compose.runtime.Composable
import androidx.compose.ui.InternalComposeUiApi
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.asSkiaBitmap
import androidx.compose.ui.input.key.Key
import androidx.compose.ui.input.key.KeyEvent
import androidx.compose.ui.input.key.KeyEventType
import androidx.compose.ui.input.pointer.PointerButton
import androidx.compose.ui.input.pointer.PointerButtons
import androidx.compose.ui.input.pointer.PointerEventType
import androidx.compose.ui.input.pointer.PointerType
import androidx.compose.ui.semantics.SemanticsNode
import androidx.compose.ui.semantics.SemanticsProperties
import androidx.compose.ui.semantics.getOrNull
import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.InternalTestApi
import androidx.compose.ui.test.SkikoComposeUiTest
import androidx.compose.ui.test.isFocused
import androidx.compose.ui.test.isRoot
import androidx.compose.ui.test.performTextInput
import androidx.compose.ui.test.v2.runSkikoComposeUiTest
import androidx.compose.ui.unit.Density
import com.sun.net.httpserver.HttpExchange
import com.sun.net.httpserver.HttpServer
import kotlinx.serialization.json.Json
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.add
import kotlinx.serialization.json.addJsonObject
import kotlinx.serialization.json.buildJsonArray
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.jsonPrimitive
import kotlinx.serialization.json.put
import kotlinx.serialization.json.putJsonArray
import org.jetbrains.skia.EncodedImageFormat
import org.jetbrains.skia.Image
import org.jetbrains.skia.Rect
import org.jetbrains.skia.Surface
import java.net.InetSocketAddress
import java.util.concurrent.CompletableFuture
import java.util.concurrent.Executors
import java.util.concurrent.LinkedBlockingQueue
import java.util.concurrent.TimeUnit
import javax.swing.JFrame
import javax.swing.SwingUtilities
import kotlin.time.Duration

/** What the driver asks at each opening: a window, and what the app needs to start in the wanted state. */
class Opening(
    private val json: JsonObject,
) {
    val width = number("width", 1280f)
    val height = number("height", 800f)
    val density = number("scale", 1f)
    val dark = this["dark"] == "true"
    val touch = this["touch"] == "true"
    val address = this["address"].orEmpty()

    operator fun get(name: String): String? = json[name]?.jsonPrimitive?.content

    private fun number(
        name: String,
        default: Float,
    ) = this[name]?.toFloatOrNull() ?: default
}

/**
 * The app without a window, driven over HTTP by `compare.mjs --side before --url compose://localhost:PORT`.
 * [start] puts the app in a clean state and gives its content; it runs again at each opening.
 */
class ReferenceServer(
    port: Int,
    private val start: (Opening) -> @Composable () -> Unit,
) {
    private val tasks = LinkedBlockingQueue<SkikoComposeUiTest.() -> Unit>()
    private val openings = LinkedBlockingQueue<Pair<Opening, CompletableFuture<Unit>>>()
    private var frozen = false
    private var opening: Opening? = null
    private var pointer = Offset.Zero

    init {
        // Never shown. Without a window, Swing ends its thread when idle and starts another: "the main thread" of a library no more
        SwingUtilities.invokeAndWait { JFrame().pack() }
        HttpServer.create(InetSocketAddress("localhost", port), 0).apply {
            executor = Executors.newCachedThreadPool()
            createContext("/") { exchange -> exchange.reply { answer(exchange) } }
            start()
        }
        println("reference on compose://localhost:$port")
    }

    /** Takes the calling thread. */
    fun run() {
        while (true) {
            val (next, ready) = openings.take()
            opening = next
            frozen = false
            tasks.clear()
            val size = Size(next.width * next.density, next.height * next.density)
            runCatching {
                val content = start(next)
                runSkikoComposeUiTest(size, Density(next.density), testTimeout = Duration.INFINITE) {
                    mainClock.autoAdvance = false
                    setContent(content)
                    ready.complete(Unit)
                    while (openings.isEmpty()) {
                        val from = System.nanoTime()
                        while (true) (tasks.poll() ?: break)()
                        if (!frozen) advance(FRAME)
                        // The clock of the app follows the real one, as long as a frame takes less than its time
                        Thread.sleep((FRAME - (System.nanoTime() - from) / 1_000_000).coerceAtLeast(0))
                    }
                }
            }.onFailure {
                it.printStackTrace()
                ready.completeExceptionally(it)
            }
        }
    }

    private fun answer(exchange: HttpExchange): Any {
        val body = exchange.requestBody.readBytes().decodeToString().ifBlank { "{}" }
        val p = Opening(Json.parseToJsonElement(body).jsonObject)

        fun float(name: String) = p[name]?.toFloat() ?: 0f
        return when (val path = exchange.requestURI.path) {
            "/open" -> CompletableFuture<Unit>().also { openings.put(p to it) }.get()
            "/freeze" -> perform { frozen = true }
            "/release" -> perform { frozen = false }
            "/advance" -> perform { advance(float("ms").toLong()) }
            "/tree" -> perform { tree() }
            "/shot" -> perform { shot(float("x"), float("y"), float("width"), float("height")) }
            "/pointer" -> perform { onMain { point(p["type"]!!, Offset(float("x"), float("y")), float("deltaY")) } }
            "/type" -> perform { onNode(isFocused()).performTextInput(p["text"]!!) }
            "/key" -> perform { onMain { press(p["key"]!!) } }
            else -> error("unknown: $path")
        }
    }

    private fun <T : Any> perform(task: SkikoComposeUiTest.() -> T): T {
        val result = CompletableFuture<T>()
        tasks.put { runCatching(task).onSuccess(result::complete).onFailure(result::completeExceptionally) }
        // An opening that failed leaves nobody to answer
        return result.get(30, TimeUnit.SECONDS)
    }

    /** The effects of the app run here: they may navigate too. */
    private fun SkikoComposeUiTest.advance(ms: Long) = onMain { mainClock.advanceTimeBy(ms) }

    /** A navigation checks that it runs in the main thread, which is Swing's here. */
    private fun onMain(block: () -> Unit) {
        if (SwingUtilities.isEventDispatchThread()) return block()
        var error: Throwable? = null
        SwingUtilities.invokeAndWait { error = runCatching(block).exceptionOrNull() }
        error?.let { throw it }
    }

    private val scale get() = opening!!.density

    private fun SkikoComposeUiTest.point(
        type: String,
        at: Offset,
        deltaY: Float,
    ) {
        val touch = opening!!.touch
        if (type == "scroll") {
            if (!touch) return send(PointerEventType.Scroll, at, scroll = Offset(0f, deltaY / WHEEL_LINE))
            // A finger: the content follows it, without a fling at the end
            val steps = 20
            // What the finger does before the list takes it
            val way = deltaY + if (deltaY > 0) TOUCH_SLOP else -TOUCH_SLOP
            send(PointerEventType.Press, at)
            repeat(steps) {
                mainClock.advanceTimeBy(FRAME)
                send(PointerEventType.Move, at - Offset(0f, way * (it + 1) / steps))
            }
            repeat(10) {
                mainClock.advanceTimeBy(FRAME)
                send(PointerEventType.Move, at - Offset(0f, way))
            }
            return send(PointerEventType.Release, at - Offset(0f, way))
        }
        val event =
            when (type) {
                "move" -> PointerEventType.Move
                "down" -> PointerEventType.Press
                else -> PointerEventType.Release
            }
        // A finger exists only while it touches
        if (!touch || event != PointerEventType.Move || pressed) send(event, at)
    }

    private var pressed = false

    private fun SkikoComposeUiTest.send(
        type: PointerEventType,
        at: Offset,
        scroll: Offset = Offset.Zero,
    ) {
        if (type == PointerEventType.Press) pressed = true
        if (type == PointerEventType.Release) pressed = false
        pointer = at
        scene.sendPointerEvent(
            eventType = type,
            position = at * scale,
            scrollDelta = scroll,
            timeMillis = mainClock.currentTime,
            type = if (opening!!.touch) PointerType.Touch else PointerType.Mouse,
            buttons = PointerButtons(isPrimaryPressed = pressed),
            button = PointerButton.Primary.takeIf { type == PointerEventType.Press || type == PointerEventType.Release },
        )
    }

    private fun SkikoComposeUiTest.press(name: String) {
        val key =
            when (name) {
                "Tab" -> Key.Tab
                "Enter" -> Key.Enter
                "Escape" -> Key.Escape
                "Backspace" -> Key.Backspace
                "ArrowUp" -> Key.DirectionUp
                "ArrowDown" -> Key.DirectionDown
                "ArrowLeft" -> Key.DirectionLeft
                "ArrowRight" -> Key.DirectionRight
                " " -> Key.Spacebar
                else -> error("key $name")
            }
        for (type in listOf(KeyEventType.KeyDown, KeyEventType.KeyUp)) scene.sendKeyEvent(KeyEvent(key, type))
    }

    /** Every node with a text or a description, and where it is, in dp. */
    private fun SkikoComposeUiTest.tree(): String {
        val nodes = mutableListOf<Pair<SemanticsNode, List<String>>>()

        fun visit(node: SemanticsNode) {
            val config = node.config
            val texts =
                config.getOrNull(SemanticsProperties.ContentDescription).orEmpty() +
                    config.getOrNull(SemanticsProperties.Text).orEmpty().map { it.text } +
                    listOfNotNull(config.getOrNull(SemanticsProperties.EditableText)?.text)
            if (texts.isNotEmpty()) nodes += node to texts
            node.children.forEach(::visit)
        }
        onAllNodes(isRoot(), useUnmergedTree = true).fetchSemanticsNodes(atLeastOneRootRequired = false).forEach(::visit)
        return buildJsonArray {
            for ((node, texts) in nodes) addJsonObject {
                val box = node.boundsInRoot
                putJsonArray("texts") { texts.forEach { add(it) } }
                put("role", node.config.getOrNull(SemanticsProperties.Role)?.toString())
                put("x", box.left / scale)
                put("y", box.top / scale)
                put("width", box.width / scale)
                put("height", box.height / scale)
            }
        }.toString()
    }

    private fun SkikoComposeUiTest.shot(
        x: Float,
        y: Float,
        width: Float,
        height: Float,
    ): ByteArray {
        val image = Image.makeFromBitmap(captureToImage().asSkiaBitmap())
        if (width == 0f) return image.encodeToData(EncodedImageFormat.PNG)!!.bytes
        val surface = Surface.makeRasterN32Premul((width * scale).toInt(), (height * scale).toInt())
        val part = Rect.makeXYWH(x * scale, y * scale, width * scale, height * scale)
        surface.canvas.drawImageRect(image, part, Rect.makeWH(part.width, part.height))
        return surface.makeImageSnapshot().encodeToData(EncodedImageFormat.PNG)!!.bytes
    }

    private fun HttpExchange.reply(answer: () -> Any) {
        val (status, body) =
            runCatching(answer).fold(
                { 200 to if (it is ByteArray) it else (it as? String ?: "").encodeToByteArray() },
                { 500 to ((it.cause ?: it).message ?: it.toString()).encodeToByteArray() },
            )
        sendResponseHeaders(status, if (body.isEmpty()) -1 else body.size.toLong())
        responseBody.use { if (body.isNotEmpty()) it.write(body) }
        close()
    }

    private companion object {
        const val FRAME = 16L

        /** What a notch of the wheel is worth on the desktop, in dp. */
        const val WHEEL_LINE = 64f

        const val TOUCH_SLOP = 18f
    }
}
