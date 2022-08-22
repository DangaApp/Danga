class Field {
  constructor(name, description, hint, required = false, defaultValue = "") {
    this.name = name;
    this.description = description;
    this.hint = hint;
    this.required = required;
    this.defaultValue = defaultValue;
  }
}
