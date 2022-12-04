class Titles {
  bool? ready;
  String? id;
  String? title;
  List<String>? altTitles;
  List<Authors>? authors;
  List<Artists>? artists;
  String? contentRating;
  String? createdAt;
  String? description;
  bool? isLocked;
  String? lastChapter;
  String? lastVolume;
  List<LocalizedAltTitles>? localizedAltTitles;
  Biography? localizedDescription;
  LocalizedAltTitles? localizedTitle;
  String? originalLanguage;
  String? publicationDemographic;
  String? state;
  String? status;
  List<Tags>? tags;
  String? updatedAt;
  int? version;
  Null? year;
  MainCover? mainCover;

  Titles(
      {this.ready,
      this.id,
      this.title,
      this.altTitles,
      this.authors,
      this.artists,
      this.contentRating,
      this.createdAt,
      this.description,
      this.isLocked,
      this.lastChapter,
      this.lastVolume,
      this.localizedAltTitles,
      this.localizedDescription,
      this.localizedTitle,
      this.originalLanguage,
      this.publicationDemographic,
      this.state,
      this.status,
      this.tags,
      this.updatedAt,
      this.version,
      this.year,
      this.mainCover});

  Titles.fromJson(Map<String, dynamic> json) {
    ready = json['ready'];
    id = json['id'];
    title = json['title'];
    altTitles = json['altTitles'].cast<String>();
    if (json['authors'] != null) {
      authors = <Authors>[];
      json['authors'].forEach((v) {
        authors!.add(new Authors.fromJson(v));
      });
    }
    if (json['artists'] != null) {
      artists = <Artists>[];
      json['artists'].forEach((v) {
        artists!.add(new Artists.fromJson(v));
      });
    }
    contentRating = json['contentRating'];
    createdAt = json['createdAt'];
    description = json['description'];
    isLocked = json['isLocked'];
    lastChapter = json['lastChapter'];
    lastVolume = json['lastVolume'];
    if (json['localizedAltTitles'] != null) {
      localizedAltTitles = <LocalizedAltTitles>[];
      json['localizedAltTitles'].forEach((v) {
        localizedAltTitles!.add(new LocalizedAltTitles.fromJson(v));
      });
    }
    localizedDescription = json['localizedDescription'] != null
        ? new Biography.fromJson(json['localizedDescription'])
        : null;
    localizedTitle = json['localizedTitle'] != null
        ? new LocalizedAltTitles.fromJson(json['localizedTitle'])
        : null;
    originalLanguage = json['originalLanguage'];
    publicationDemographic = json['publicationDemographic'];
    state = json['state'];
    status = json['status'];
    if (json['tags'] != null) {
      tags = <Tags>[];
      json['tags'].forEach((v) {
        tags!.add(new Tags.fromJson(v));
      });
    }
    updatedAt = json['updatedAt'];
    version = json['version'];
    year = json['year'];
    mainCover = json['mainCover'] != null
        ? new MainCover.fromJson(json['mainCover'])
        : null;
  }

  Map<String, dynamic> toJson() {
    final Map<String, dynamic> data = new Map<String, dynamic>();
    data['ready'] = this.ready;
    data['id'] = this.id;
    data['title'] = this.title;
    data['altTitles'] = this.altTitles;
    if (this.authors != null) {
      data['authors'] = this.authors!.map((v) => v.toJson()).toList();
    }
    if (this.artists != null) {
      data['artists'] = this.artists!.map((v) => v.toJson()).toList();
    }
    data['contentRating'] = this.contentRating;
    data['createdAt'] = this.createdAt;
    data['description'] = this.description;
    data['isLocked'] = this.isLocked;
    data['lastChapter'] = this.lastChapter;
    data['lastVolume'] = this.lastVolume;
    if (this.localizedAltTitles != null) {
      data['localizedAltTitles'] =
          this.localizedAltTitles!.map((v) => v.toJson()).toList();
    }
    if (this.localizedDescription != null) {
      data['localizedDescription'] = this.localizedDescription!.toJson();
    }
    if (this.localizedTitle != null) {
      data['localizedTitle'] = this.localizedTitle!.toJson();
    }
    data['originalLanguage'] = this.originalLanguage;
    data['publicationDemographic'] = this.publicationDemographic;
    data['state'] = this.state;
    data['status'] = this.status;
    if (this.tags != null) {
      data['tags'] = this.tags!.map((v) => v.toJson()).toList();
    }
    data['updatedAt'] = this.updatedAt;
    data['version'] = this.version;
    data['year'] = this.year;
    if (this.mainCover != null) {
      data['mainCover'] = this.mainCover!.toJson();
    }
    return data;
  }
}
