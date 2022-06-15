class Chapter {
  final String _url;
  final String _title;
  final String _mangaId;

  Chapter(this._url, this._title, this._mangaId);

  factory Chapter.fromJson(Map<String, dynamic> json) {
    return Chapter(json["url"], json["title"], json["mangaId"]);
  }
}
