import io.github.opletter.css2kobweb.css2kobwebAsCode

@JsModule("node:fs")
@JsNonModule
private external object Fs {
    fun readFileSync(path: dynamic, encoding: String): String
}

/** A construct the converter loses or gets wrong without saying so. */
private class Loss(pattern: String, val advice: String) {
    val regex = Regex(pattern, RegexOption.IGNORE_CASE)
}

private val Losses = listOf(
    Loss("""@(media|supports|container|layer|font-face|property)\b[^{;]*""", "dropped, with what it contains"),
    Loss("""[^;{}]*!\s*important""", "!important dropped"),
    Loss("""--[\w-]+\s*:[^;}]*""", "variable replaced by its value: use a StyleVariable to keep it"),
    Loss("""[\w-]+\s*:[^;{}]*color-mix\([^;}]*""", "converted wrongly: write it with colorMix(…)"),
    Loss("""box-shadow\s*:(\([^()]*(\([^()]*\)[^()]*)*\)|[^;,(}])*,[^;}]*""", "several shadows merged into one: BoxShadow.of(…) for each"),
    Loss("""[\w-]+\s*:[^;{}]*url\(\s*["']?[a-z]+:[^)]*""", "address with a scheme: cut at its colon"),
)

private val Comment = Regex("""/\*[\s\S]*?\*/""")

/** Blanks the comments out, keeping the line numbers. */
private fun String.withoutComments() = replace(Comment) { match -> match.value.replace(Regex("[^\n]"), " ") }

private val Definition = Regex("""(--[\w-]+)\s*:""")
private val Use = Regex("""var\(\s*(--[\w-]+)[^)]*\)""")

/** The variables read but not defined in [css], which come out as invalid code. */
private fun unknownVariables(css: String): List<Pair<Int, String>> {
    val defined = Definition.findAll(css).map { it.groupValues[1] }.toSet()
    return Use.findAll(css).filter { it.groupValues[1] !in defined }.map { it.range.first to it.value }.toList()
}

/** The rules with another one nested in them (`&:hover { }`), at the start of the nested one. */
private fun nestedRules(css: String): List<Pair<Int, String>> {
    val openings = ArrayDeque<String>()
    var start = 0
    return buildList {
        css.forEachIndexed { index, char ->
            when (char) {
                '{' -> {
                    val selector = css.substring(start, index)
                    if (openings.isNotEmpty() && openings.none { it.startsWith("@") }) add(start to selector)
                    openings.addLast(selector.trim())
                }
                '}' -> openings.removeLastOrNull()
            }
            if (char == '{' || char == '}' || char == ';') start = index + 1
        }
    }
}

private fun lossesOf(css: String): List<String> = Losses
    .flatMap { loss -> loss.regex.findAll(css).map { Triple(it.range.first, it.value, loss.advice) } }
    .plus(unknownVariables(css).map { (at, text) -> Triple(at, text, "comes out as invalid code: MyVar.value()") })
    .plus(nestedRules(css).map { (at, text) -> Triple(at, text, "nested: the whole rule around it is dropped, unnest it") })
    .map { (at, match, advice) ->
        val text = match.trim()
        val start = at + match.indexOf(text)
        val line = css.substring(0, start).count { it == '\n' } + 1
        line to "line $line: `${text.replace(Regex("\\s+"), " ").take(70)}`: $advice"
    }
    .sortedBy { it.first }
    .map { it.second }

fun main() {
    val file = js("process.argv[2]") as String?
    val css = Fs.readFileSync(file ?: 0, "utf8")
    if (css.isBlank()) return

    println(css2kobwebAsCode(css).joinToString(""))

    val losses = lossesOf(css.withoutComments())
    if (losses.isNotEmpty()) {
        println("\n// TO REDO BY HAND, the converter does not handle it:")
        losses.forEach { println("// - $it") }
    }
}
