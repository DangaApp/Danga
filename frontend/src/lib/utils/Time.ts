export default abstract class Time {
  static getCurrentTime(): Date {
    const timeElapsed = Date.now();
    return new Date(timeElapsed);
  }

  static getFormattedDate(): string {
    return this.formatDate(this.getCurrentTime());
  }

  static formatDate(date: Date): string {
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const year = date.getFullYear();

    const hour = date.getHours();
    const minute = this.prefixZero(date.getMinutes());
    const second = this.prefixZero(date.getSeconds());
    const millisecond = date.getMilliseconds();
    return `${month}/${day}/${year} ${hour}:${minute}:${second}.${millisecond}`;
  }

  static prefixZero(number: number): string {
    if (number < 10) {
      return `0${number}`;
    }
    return number.toString();
  }

  static checkIfAfter(first: Date, second: Date): boolean {
    return (first.getTime() - second.getTime()) < 0;
  }

  static secondsBetweenDates(starting: Date, ending: Date): number {
    return Math.round(Math.abs(starting.getTime() - ending.getTime())/1000);
  }

  static addSecondsToTime(startingTime: Date, seconds: number): Date {
    const milli: number = seconds * 1000;

    return new Date(startingTime.getTime() + milli);
  }
}
