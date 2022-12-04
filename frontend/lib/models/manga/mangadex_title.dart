class MangadexTitle {
  List<Titles>? titles;
  int? totalResults;

  MangadexTitle({this.titles, this.totalResults});

  MangadexTitle.fromJson(Map<String, dynamic> json) {
    if (json['titles'] != null) {
      titles = <Titles>[];
      json['titles'].forEach((v) {
        titles!.add(new Titles.fromJson(v));
      });
    }
    totalResults = json['totalResults'];
  }

  Map<String, dynamic> toJson() {
    final Map<String, dynamic> data = new Map<String, dynamic>();
    if (this.titles != null) {
      data['titles'] = this.titles!.map((v) => v.toJson()).toList();
    }
    data['totalResults'] = this.totalResults;
    return data;
  }
}
