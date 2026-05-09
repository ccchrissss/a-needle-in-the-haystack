function findNeedle(haystack) {
  return "found the needle at position " + haystack.indexOf("needle")
}

// params: array
// return: string ...the message + index of the needle
// e.g.
// findNeedle( ["hay", "garbage", "hay", "cowpoop", "needle", "cat", "rat"] )
// "found the needle at position 4"
// findNeedle( ["needle", "hay", "haaaaay"] )
// 
// return msg + haystack.indexOf("needle")