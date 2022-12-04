class Authors {
  String? id;
  String? createdAt;
  Null? imageUrl;
  List<String>? mangaIds;
  String? name;
  String? updatedAt;

  Authors(
      {this.id,
      this.createdAt,
      this.imageUrl,
      this.mangaIds,
      this.name,
      this.updatedAt});

  Authors.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    createdAt = json['createdAt'];
    imageUrl = json['imageUrl'];
    mangaIds = json['mangaIds'].cast<String>();
    name = json['name'];
    updatedAt = json['updatedAt'];
  }

  Map<String, dynamic> toJson() {
    final Map<String, dynamic> data = new Map<String, dynamic>();
    data['id'] = this.id;
    data['createdAt'] = this.createdAt;
    data['imageUrl'] = this.imageUrl;
    data['mangaIds'] = this.mangaIds;
    data['name'] = this.name;
    data['updatedAt'] = this.updatedAt;
    return data;
  }
}
