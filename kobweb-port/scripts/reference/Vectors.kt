package reference

import androidx.compose.ui.graphics.PathFillType
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.graphics.vector.PathNode
import androidx.compose.ui.graphics.vector.VectorGroup
import androidx.compose.ui.graphics.vector.VectorPath
import java.io.File

/**
 * Writes as SVG the icons that exist only as Kotlin code (`Icons.Filled.Search`), under the names Compose gives them:
 * `Icons.Filled.Search`, `Icons.AutoMirrored.Rounded.ArrowBack`… [imports] are the lines `import …icons.…` of the app.
 */
fun writeIcons(
    imports: List<String>,
    packageName: String,
    output: File,
) {
    val prefix = "androidx.compose.material.icons."
    val icons =
        imports.map { it.removePrefix("import ").trim() }.filter { it.startsWith(prefix) }.distinct().mapNotNull { name ->
            val style = name.removePrefix(prefix).substringBeforeLast('.')
            val icon = name.substringAfterLast('.')
            runCatching { Triple(style, icon, iconOf(style, icon)) }
                .onFailure { println("Not found: $name (${it::class.simpleName})") }
                .getOrNull()
        }

    fun StringBuilder.objects(
        styles: Map<String, List<Triple<String, String, ImageVector>>>,
        indent: String,
    ) = styles.toSortedMap().forEach { (style, list) ->
        appendLine("${indent}object ${style.replaceFirstChar(Char::uppercase)} {")
        list.sortedBy { it.second }.forEach { (_, name, vector) ->
            val mirrored = if (vector.autoMirror) ", mirrored = true" else ""
            val box = "0 0 ${vector.viewportWidth.short()} ${vector.viewportHeight.short()}"
            appendLine("$indent    val $name get() = IconData(\"$box\", \"\"\"${vector.root.svg()}\"\"\"$mirrored)")
        }
        appendLine("$indent}")
    }
    output.parentFile.mkdirs()
    output.writeText(
        buildString {
            appendLine("// Generated from the icons of Compose by the reference's `writeIcons`")
            appendLine("package $packageName\n")
            appendLine("/** A vector drawn in the page: it takes the color of the text around it. */")
            appendLine("class IconData(val viewBox: String, val body: String, val mirrored: Boolean = false)\n")
            appendLine("object Icons {")
            val (mirrored, plain) = icons.partition { it.first.startsWith("automirrored.") }
            objects(plain.groupBy { it.first }, "    ")
            appendLine("    object AutoMirrored {")
            objects(mirrored.groupBy { it.first.removePrefix("automirrored.") }, "        ")
            appendLine("    }")
            appendLine("}")
        },
    )
    println("${icons.size} icons")
}

private fun iconOf(
    style: String,
    name: String,
): ImageVector {
    val file = Class.forName("androidx.compose.material.icons.$style.${name}Kt")
    val getter = file.methods.first { it.name == "get$name" && it.returnType == ImageVector::class.java }
    // The receiver, `Icons.Filled`, is not read by the getter
    return getter.invoke(null, receiverOf(getter.parameterTypes.single())) as ImageVector
}

private fun receiverOf(type: Class<*>): Any = type.getField("INSTANCE").get(null)

private fun Float.short(): String = if (this % 1f == 0f) toInt().toString() else (Math.round(this * 1000) / 1000f).toString()

private fun VectorGroup.svg(): String =
    joinToString("") { node ->
        when (node) {
            is VectorGroup -> {
                val transform = "translate(${(node.translationX + node.pivotX).short()} ${(node.translationY + node.pivotY).short()}) " +
                    "rotate(${node.rotation.short()}) scale(${node.scaleX.short()} ${node.scaleY.short()}) " +
                    "translate(${(-node.pivotX).short()} ${(-node.pivotY).short()})"
                val moved = node.translationX != 0f || node.translationY != 0f || node.rotation != 0f || node.scaleX != 1f || node.scaleY != 1f
                if (moved) "<g transform=\"$transform\">${node.svg()}</g>" else node.svg()
            }

            is VectorPath -> {
                val rule = if (node.pathFillType == PathFillType.EvenOdd) " fill-rule=\"evenodd\"" else ""
                val fill = if (node.fill is SolidColor) "" else " fill=\"none\""
                val alpha = if (node.fillAlpha < 1f) " fill-opacity=\"${node.fillAlpha.short()}\"" else ""
                val stroke = if (node.stroke is SolidColor && node.strokeLineWidth > 0f) {
                    " stroke=\"currentColor\" stroke-width=\"${node.strokeLineWidth.short()}\"" +
                        (if (node.strokeLineCap == StrokeCap.Round) " stroke-linecap=\"round\"" else "") +
                        (if (node.strokeLineJoin == StrokeJoin.Round) " stroke-linejoin=\"round\"" else "")
                } else {
                    ""
                }
                "<path d=\"${node.pathData.joinToString("") { it.svg() }}\"$rule$fill$alpha$stroke/>"
            }
        }
    }

private fun PathNode.svg(): String {
    fun command(
        letter: String,
        vararg values: Float,
    ) = letter + values.joinToString(" ") { it.short() }.replace(" -", "-")

    fun flag(value: Boolean) = if (value) 1f else 0f
    return when (this) {
        is PathNode.Close -> "z"
        is PathNode.MoveTo -> command("M", x, y)
        is PathNode.RelativeMoveTo -> command("m", dx, dy)
        is PathNode.LineTo -> command("L", x, y)
        is PathNode.RelativeLineTo -> command("l", dx, dy)
        is PathNode.HorizontalTo -> command("H", x)
        is PathNode.RelativeHorizontalTo -> command("h", dx)
        is PathNode.VerticalTo -> command("V", y)
        is PathNode.RelativeVerticalTo -> command("v", dy)
        is PathNode.CurveTo -> command("C", x1, y1, x2, y2, x3, y3)
        is PathNode.RelativeCurveTo -> command("c", dx1, dy1, dx2, dy2, dx3, dy3)
        is PathNode.ReflectiveCurveTo -> command("S", x1, y1, x2, y2)
        is PathNode.RelativeReflectiveCurveTo -> command("s", dx1, dy1, dx2, dy2)
        is PathNode.QuadTo -> command("Q", x1, y1, x2, y2)
        is PathNode.RelativeQuadTo -> command("q", dx1, dy1, dx2, dy2)
        is PathNode.ReflectiveQuadTo -> command("T", x, y)
        is PathNode.RelativeReflectiveQuadTo -> command("t", dx, dy)
        is PathNode.ArcTo -> command("A", horizontalEllipseRadius, verticalEllipseRadius, theta, flag(isMoreThanHalf), flag(isPositiveArc), arcStartX, arcStartY)
        is PathNode.RelativeArcTo -> command("a", horizontalEllipseRadius, verticalEllipseRadius, theta, flag(isMoreThanHalf), flag(isPositiveArc), arcStartDx, arcStartDy)
    }
}
