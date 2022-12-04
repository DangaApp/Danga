class MainCover {
  String? id;
  String? createdAt;
  String? description;
  String? image256;
  String? image512;
  String? imageSource;
  String? locale;
  String? mangaId;
  String? updatedAt;
  Null? volume;

  MainCover(
      {this.id,
      this.createdAt,
      this.description,
      this.image256,
      this.image512,
      this.imageSource,
      this.locale,
      this.mangaId,
      this.updatedAt,
      this.volume});

  MainCover.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    createdAt = json['createdAt'];
    description = json['description'];
    image256 = json['image256'];
    image512 = json['image512'];
    imageSource = json['imageSource'];
    locale = json['locale'];
    mangaId = json['mangaId'];
    updatedAt = json['updatedAt'];
    volume = json['volume'];
  }

  Map<String, dynamic> toJson() {
    final Map<String, dynamic> data = new Map<String, dynamic>();
    data['id'] = this.id;
    data['createdAt'] = this.createdAt;
    data['description'] = this.description;
    data['image256'] = this.image256;
    data['image512'] = this.image512;
    data['imageSource'] = this.imageSource;
    data['locale'] = this.locale;
    data['mangaId'] = this.mangaId;
    data['updatedAt'] = this.updatedAt;
    data['volume'] = this.volume;
    return data;
  }
}
