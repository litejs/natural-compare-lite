


/*
 * @version    1.4.1
 * @date       2026-09-02
 * @stability  3 - Stable
 * @author     Lauri Rooden (https://github.com/litejs/natural-compare-lite)
 * @license    MIT License
 */


var naturalCompare = function(a, b) {
	var i, codeA
	, codeB = 1
	, posA = 0
	, posB = 0
	, alphabet = String.alphabet
	, alen = alphabet ? alphabet.length : 0

	function getCode(str, pos, code) {
		if (code) {
			for (i = pos; code = getCode(str, i), code < 76 && code > 65;) ++i;
			return +str.slice(pos - 1, i)
		}
		code = alphabet && pos < str.length ? alphabet.indexOf(str.charAt(pos)) : -1
		if (code > -1) return code + 76    // alphabet sits right after 0-9
		code = ((code = str.charCodeAt(pos) || 0), code < 45 || code > 127) ? code
			: code < 46 ? 65               // -
			: code < 48 ? code - 1
			: code < 58 ? code + 18        // 0-9
			: code < 65 ? code - 11
			: code < 91 ? code + 11        // A-Z
			: code < 97 ? code - 37
			: code < 123 ? code + 5        // a-z
			: code - 63
		return code < 76 ? code : code + alen  // push the rest past the alphabet
	}


	if ((a+="") != (b+="")) for (;codeB;) {
		codeA = getCode(a, posA++)
		codeB = getCode(b, posB++)

		if (codeA < 76 && codeB < 76 && codeA > 66 && codeB > 66) {
			var startA = posA - 1
			, startB = posB - 1

			codeA = getCode(a, posA, posA)
			codeB = getCode(b, posB, posA = i)
			posB = i

			// Compare digits when distinct integers round to the same Number.
			if (codeA === codeB && codeA > 9007199254740991) {
				var digitsA = a.slice(startA, posA).replace(/^0+/, "")
				, digitsB = b.slice(startB, posB).replace(/^0+/, "")

				if (digitsA.length !== digitsB.length) return digitsA.length < digitsB.length ? -1 : 1
				if (digitsA !== digitsB) return digitsA < digitsB ? -1 : 1
			}
		}

		if (codeA != codeB) return (codeA < codeB) ? -1 : 1
	}
	return 0
}

try {
	module.exports = naturalCompare;
} catch (e) {
	String.naturalCompare = naturalCompare;
}
