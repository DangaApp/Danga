class Title {
  final String id;
  final String title;
  final String posterUrl;

  Title(this.id, this.title, this.posterUrl);

  factory Title.fromJson(Map<String, dynamic> json) {
    return Title(json["id"], json["title"], json["posterUrl"]);
  }
}
