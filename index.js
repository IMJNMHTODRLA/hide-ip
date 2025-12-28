"use strict"

/**
 * 
 * @param {String} ip ipv4 or ipv6
 * @param {Object} options defalut {level = 2, maskChar = "*"}
 * @returns {string}
 */
function hideIp(ip, options = {}) {
    if (typeof ip != "string") return ip

    const {level = 2, maskChar = "*"} = options
    if (level <= 0) return ip

    if (ip.includes(".")) {
        const parts = ip.split(".")
        return parts
            .map((part, i) => (i >= parts.length - level ? maskChar.repeat(part.length) : part))
            .join(".")
    }

    if (ip.includes(":")) {
        const parts = ip.split(":")
        return parts
            .map((part, i) => (i >= parts.length - level ? maskChar.repeat(Math.max(part.length, 1)) : part))
            .join(":")
    }

    return ip
}

module.exports = hideIp