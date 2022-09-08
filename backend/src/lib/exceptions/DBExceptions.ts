export class EntryMissingException extends Error {
  constructor(public dbName: string, searchType: string, searchValue: any) {
    super(`Entry not found with ${searchType}: ${searchValue}`);
  }
}
