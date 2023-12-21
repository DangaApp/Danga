// Info for a UI element
export default class Field {
  constructor(
    public key: string,
    public name: string,
    public description: string,
    public hint: string,
    public required: boolean = false,
    public defaultValue: string = ""
  ) {}
}
