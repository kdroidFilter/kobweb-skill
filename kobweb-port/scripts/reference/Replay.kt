package reference

import okhttp3.Interceptor
import okhttp3.MediaType.Companion.toMediaTypeOrNull
import okhttp3.Protocol
import okhttp3.Response
import okhttp3.ResponseBody.Companion.toResponseBody
import java.io.File
import java.security.MessageDigest
import kotlinx.serialization.json.Json
import kotlinx.serialization.json.buildJsonObject
import kotlinx.serialization.json.int
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.jsonPrimitive
import kotlinx.serialization.json.put

/**
 * For OkHttp's `addInterceptor`, or the app's Ktor client on its OkHttp engine: answers from the folder `replay.dir`, in the format of compare.mjs; what is missing is asked once and kept.
 * Everything but a GET is answered here: a test never writes to a real server.
 */
object Replay : Interceptor {
    val dir: File? = System.getProperty("replay.dir")?.let(::File)

    override fun intercept(chain: Interceptor.Chain): Response {
        val request = chain.request()
        val url = request.url.toString()
        if (dir == null) return chain.proceed(request)
        val answer = Response.Builder().request(request).protocol(Protocol.HTTP_1_1).message("replay")
        if (request.method != "GET") return answer.code(503).body("".toResponseBody()).build()
        val name = MessageDigest.getInstance("SHA-1").digest(url.toByteArray()).joinToString("") { "%02x".format(it) }
        val file = File(dir, name)
        val meta = File(dir, "$name.json")
        synchronized(url.intern()) {
            if (!meta.exists()) {
                chain.proceed(request).use { real ->
                    file.writeBytes(real.body.bytes())
                    meta.writeText(
                        buildJsonObject {
                            put("url", url)
                            put("status", real.code)
                            put("type", real.header("content-type"))
                        }.toString(),
                    )
                }
            }
        }
        val json = Json.parseToJsonElement(meta.readText()).jsonObject
        val type = json["type"]?.jsonPrimitive?.content.orEmpty()
        return answer.code(json.getValue("status").jsonPrimitive.int).header("content-type", type)
            .body(file.readBytes().toResponseBody(type.toMediaTypeOrNull())).build()
    }
}
