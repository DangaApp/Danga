import NamingFormatType from "../../models/NamingFormatType";

export default class NamingFormatTypes {
  private static instance: NamingFormatTypes;

  types: Array<NamingFormatType> = [];

  private constructor() {
    this.init();
  }

  static getInstance(): NamingFormatTypes {
    if (!NamingFormatTypes.instance) {
      NamingFormatTypes.instance = new NamingFormatTypes();
    }
    return NamingFormatTypes.instance;
  }

  private init() {
    this.types.push(new NamingFormatType("Id", "%ID%", "The id of the manga"));
    this.types.push(new NamingFormatType("Title", "%TITLE%", "The title of the manga"));
    this.types.push(new NamingFormatType("Chapter Title", "%CHAPTER_TITLE%", "The title of the chapter"));
    this.types.push(new NamingFormatType("Chapter number", "%CHAPTER_NUM%", "The number of the chapter"));
    this.types.push(new NamingFormatType("Author", "%AUTHOR%", "The author of the manga's last name"));
    this.types.push(new NamingFormatType("Release Year", "%YEAR%", "The release year of the manga"));
  }

  getTypeFromIdentifier(identifier: string): NamingFormatType | undefined {
    return this.types.find((t) => t.identifier === identifier);
  }

  getTypeFromName(name: string): NamingFormatType | undefined {
    return this.types.find((t) => t.name === name);
  }

  getAllIdentifiers(): Array<string> {
    return this.types.map((t) => t.identifier);
  }

  get Types(): Array<NamingFormatType> {
    return this.types;
  }
}
