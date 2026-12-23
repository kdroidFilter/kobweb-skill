package reference

import io.ktor.client.engine.HttpClientEngine
import io.ktor.client.engine.mock.MockEngine
import io.ktor.client.engine.mock.respond
import io.ktor.http.HttpHeaders
import io.ktor.http.HttpMethod
import io.ktor.http.HttpStatusCode
import io.ktor.http.headersOf
import kotlinx.serialization.json.Json
import kotlinx.serialization.json.buildJsonObject
import kotlinx.serialization.json.contentOrNull
import kotlinx.serialization.json.int
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.jsonPrimitive
import kotlinx.serialization.json.put
import java.io.File
import java.net.URI
import java.net.http.HttpClient
import java.net.http.HttpRequest
import java.net.http.HttpResponse
import java.security.MessageDigest

/**
 * `Replay.kt` for Ktor on another engine than OkHttp (needs `ktor-client-mock`): `HttpClient(replayEngine()) { … }`.
 * Answers from `replay.dir`, in the format of compare.mjs; what is missing is asked once and kept, and everything but
 * a GET is refused here.
 */
fun replayEngine(dir: File = File(System.getProperty("replay.dir"))): HttpClientEngine =
    MockEngine { request ->
        if (request.method != HttpMethod.Get) return@MockEngine respond("", HttpStatusCode.ServiceUnavailable)
        val url = request.url.toString()
        val name = MessageDigest.getInstance("SHA-1").digest(url.toByteArray()).joinToString("") { "%02x".format(it) }
        val body = File(dir, name)
        val meta = File(dir, "$name.json")
        synchronized(name.intern()) {
            if (!meta.exists()) {
                val real =
                    HttpClient.newHttpClient()
                        .send(HttpRequest.newBuilder(URI(url)).build(), HttpResponse.BodyHandlers.ofByteArray())
                body.writeBytes(real.body())
                meta.writeText(
                    buildJsonObject {
                        put("url", url)
                        put("status", real.statusCode())
                        put("type", real.headers().firstValue("content-type").orElse(null))
                    }.toString(),
                )
            }
        }
        val json = Json.parseToJsonElement(meta.readText()).jsonObject
        respond(
            body.readBytes(),
            HttpStatusCode.fromValue(json.getValue("status").jsonPrimitive.int),
            headersOf(HttpHeaders.ContentType, json["type"]?.jsonPrimitive?.contentOrNull ?: "application/octet-stream"),
        )
    }
