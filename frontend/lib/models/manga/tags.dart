class Tags {
  String? id;
  String? name;
  Null? description;
  LocalizedAltTitles? localizedName;
  Biography? localizedDescription;
  String? group;

  Tags(
      {this.id,
      this.name,
      this.description,
      this.localizedName,
      this.localizedDescription,
      this.group});

  Tags.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    name = json['name'];
    description = json['description'];
    localizedName = json['localizedName'] != null
        ? new LocalizedAltTitles.fromJson(json['localizedName'])
        : null;
    localizedDescription = json['localizedDescription'] != null
        ? new Biography.fromJson(json['localizedDescription'])
        : null;
    group = json['group'];
  }

  Map<String, dynamic> toJson() {
    final Map<String, dynamic> data = new Map<String, dynamic>();
    data['id'] = this.id;
    data['name'] = this.name;
    data['description'] = this.description;
    if (this.localizedName != null) {
      data['localizedName'] = this.localizedName!.toJson();
    }
    if (this.localizedDescription != null) {
      data['localizedDescription'] = this.localizedDescription!.toJson();
    }
    data['group'] = this.group;
    return data;
  }
}
