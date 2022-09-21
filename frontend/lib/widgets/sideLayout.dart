import 'package:flutter/material.dart';

class SideLayout extends StatelessWidget {
  const SideLayout({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    const Color textColor = Colors.purple;
    const TextStyle buttonStyle = TextStyle(color: textColor);

    return Container(
      child: Expanded(
        child: Container(
          padding: EdgeInsets.symmetric(horizontal: 20),
          color: Colors.lime,
          child: Column(
            children: <Widget>[
              SizedBox(height: 70),
              ListTile(
                title: Text("Discover", style: buttonStyle),
                leading: Icon(Icons.manage_search, color: textColor),
                onTap: () {},
              ),
              ListTile(
                title: Text("Import", style: buttonStyle),
                leading: Icon(Icons.import_export_rounded, color: textColor),
                onTap: () {},
              ),
              ListTile(
                title: Text("Library", style: buttonStyle),
                leading: Icon(Icons.library_books, color: textColor),
                onTap: () {},
              ),
              ListTile(
                title: Text("Downloads", style: buttonStyle),
                leading: Icon(Icons.download, color: textColor),
                onTap: () {},
              ),
              ListTile(
                title: Text("Settings", style: buttonStyle),
                leading: Icon(Icons.settings, color: textColor),
                onTap: () {},
              ),
              ListTile(
                title: Text("Logout", style: buttonStyle),
                leading: Icon(Icons.logout, color: textColor),
                onTap: () {},
              ),
            ],
          ),
        ),
      ),
    );
  }
}
