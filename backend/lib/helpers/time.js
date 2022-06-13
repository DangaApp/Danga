const Time = {
  getCurrentTime() {
    let timeElapsed = Date.now();
    return new Date(timeElapsed);
  },

  getFormattedDate() {
    let time = this.getCurrentTime();
    let month = time.getMonth() + 1;
    let day = time.getDate();
    let year = time.getFullYear();

    let hour = time.getHours();
    let minute = this.prefixZero(time.getMinutes());
    let second = this.prefixZero(time.getSeconds());
    let millisecond = time.getMilliseconds();
    return `${month}/${day}/${year} ${hour}:${minute}:${second}.${millisecond}`;
  },

  prefixZero(number) {
    if (number < 10) {
      return `0${number}`;
    }
    return number;
  },

  timeSince(time) {
    let currTime = this.getCurrentTime();
    let diff = currTime - time;
    if (diff < 0) {
      console.error("Given time is after the current time");
    }
    return diff;
  },
};

module.exports = Time;
