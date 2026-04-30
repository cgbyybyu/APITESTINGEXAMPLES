/**
 * Shared Karate JS helpers loaded via karate-config (`config.utils`).
 * Use from features: config.utils.* after karate-config loads this via callSingle.
 */
function fn() {
  const utils = {
    /**
     * Left-pad string or number with zeros until length reaches size (default 2).
     */
    pad(str, size) {
      let s = typeof str === 'string' ? str : str.toString();
      while (s.length < (size || 2)) {
        s = `0${s}`;
      }
      return s;
    },

    /**
     * Random alphanumeric string of given length.
     */
    getRandomString(length) {
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
      let str = '';
      for (let i = 0; i < length; i += 1) {
        str += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      return str;
    },

    /**
     * Random digits as string, up to length digits (default 5).
     */
    getNumber(length) {
      if (length > 20) {
        return utils.getNumber(20) + utils.getNumber(length - 20);
      }
      const len = typeof length !== 'undefined' ? length : 5;
      return (Math.floor(Math.random() * ((10 ** len) - 2)) + 1).toString();
    },

    /**
     * Timestamp-based id (numeric only) plus random digits.
     */
    getUniqueId() {
      return new Date().toISOString().replace(/[^0-9]/g, '') + utils.getNumber(5);
    },

    /**
     * HTTP Basic Authorization header value from username/password.
     */
    basicAuth(creds) {
      const temp = `${creds.username}:${creds.password}`;
      const Base64 = Java.type('java.util.Base64');
      const encoded = Base64.getEncoder().encodeToString(temp.getBytes());
      return `Basic ${encoded}`;
    },

    roundToTwo(num) {
      return +(`${Math.round(`${num}e+2`)}e-2`);
    },

    sleep(pauseSeconds) {
      java.lang.Thread.sleep(pauseSeconds * 1000);
    },
  };

  return utils;
}
