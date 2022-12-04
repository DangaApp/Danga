class LocalizedAltTitles {
  String? locale;
  String? string;

  LocalizedAltTitles({this.locale, this.string});

  LocalizedAltTitles.fromJson(Map<String, dynamic> json) {
    locale = json['locale'];
    string = json['string'];
  }

  Map<String, dynamic> toJson() {
    final Map<String, dynamic> data = new Map<String, dynamic>();
    data['locale'] = this.locale;
    data['string'] = this.string;
    return data;
  }
}
