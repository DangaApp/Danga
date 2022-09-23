export default abstract class Time {
  static getCurrentTime(): Date {
    let timeElapsed = Date.now();
    return new Date(timeElapsed);
  }

  static getFormattedDate(): string {
    let time = this.getCurrentTime();
    let month = time.getMonth() + 1;
    let day = time.getDate();
    let year = time.getFullYear();

    let hour = time.getHours();
    let minute = this.prefixZero(time.getMinutes());
    let second = this.prefixZero(time.getSeconds());
    let millisecond = time.getMilliseconds();
    return `${month}/${day}/${year} ${hour}:${minute}:${second}.${millisecond}`;
  }

  static prefixZero(number: number): number | string {
    if (number < 10) {
      return `0${number}`;
    }
    return number;
  }

  static timeSince(time: number): number {
    let currTime = this.getCurrentTime().getTime();
    let diff = currTime - time;
    if (diff < 0) {
      console.error("Given time is after the current time");
    }
    return diff;
  }

  static getBackupFormattedDate(): string {
    let time = this.getCurrentTime();
    let month = time.getMonth() + 1;
    let day = time.getDate();
    let year = time.getFullYear();

    return `${month}-${day}-${year}`;
  }

  static getBackupFormattedDateWithTime(): string {
    let time = this.getCurrentTime();
    let month = time.getMonth() + 1;
    let day = time.getDate();
    let year = time.getFullYear();

    let hour = time.getHours();
    let minute = this.prefixZero(time.getMinutes());
    let second = this.prefixZero(time.getSeconds());

    return `${month}-${day}-${year}--${hour}:${minute}:${second}`;
  }
}
