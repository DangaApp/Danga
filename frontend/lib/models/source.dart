class Source {
  final String _name;
  final String _url;

  Source(this._name, this._url);

  String getName() {
    return _name;
  }

  String getUrl() {
    return _url;
  }

  factory Source.fromJson(Map<String, dynamic> json) {
    return Source(json["name"], json["url"]);
  }
}
