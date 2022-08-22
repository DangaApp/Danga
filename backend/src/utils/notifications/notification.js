const Logger = require("../logger");

function Notification(name) {
  this.name = name;
  this.enabled = false;

  // Must be implemented by the child
  this.sendNotification = (message) => {
    Logger.errorWithLineNum();
  };

  this.sendTestNotification = () => {
    this.sendNotification("This is a test Danga notification!");
  };

  this.setEnable = (newVal) => {
    this.enabled = newVal;
  };

  this.getEnabled = () => {
    return this.enabled;
  };
}

module.exports = Notification;
