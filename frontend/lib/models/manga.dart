import './mangaDetails.dart';

class Manga {
  final String _id;
  final String _url;
  final String _title;
  final String _coverImageUrl;
  late MangaDetails _mangaDetails;

  Manga(
    this._id,
    this._url,
    this._title,
    this._coverImageUrl,
    authors,
    genres,
    releaseDate,
    status,
    description,
  ) {
    _mangaDetails =
        MangaDetails(authors, genres, releaseDate, status, description);
  }

  // factory Manga.fromJson(Map<String, dynamic> json) {
  //   return Manga(
  //       json["id"],
  //       json["url"],
  //       json["title"],
  //       json["coverImageUrl"],
  //       json["details"]["authors"],
  //       json["details"]["genres"],
  //       json["details"]["releaseDate"],
  //       json["details"]["status"]);
  // }
}
