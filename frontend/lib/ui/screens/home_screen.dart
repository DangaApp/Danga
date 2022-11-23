import 'package:danga/ui/screens/settings_page/settings_page.dart';
import 'package:flutter/material.dart';

import 'discover_page/discover_page.dart';
import 'downloads_page/downloads_page.dart';
import 'library_page/library_page.dart';

enum Bodies { LIBRARY, DISCOVER, DOWNLOADS, SETTINGS }

class MyHomePage extends StatefulWidget {
  const MyHomePage({Key? key}) : super(key: key);

  @override
  State<MyHomePage> createState() => _MyHomePageState();
}

class _MyHomePageState extends State<MyHomePage> {
  List<Widget> bodyPages = [
    const LibraryPage(),
    const DiscoverPage(),
    const DownloadsPage(),
    const SettingsPage()
  ];
  Bodies pageIndex = Bodies.LIBRARY;

  @override
  Widget build(BuildContext context) {
    ButtonStyle actionButtonStyle = TextButton.styleFrom(primary: Colors.black);

    return Scaffold(
      appBar: AppBar(
        title: const SizedBox(
          height: 40,
          child: Image(
            image: AssetImage("../assets/logo/danga_transparent.png"),
          ),
        ),
        actions: [
          TextButton(
              child: const Text("Library"),
              onPressed: () {
                switchPage(Bodies.LIBRARY);
              },
              style: actionButtonStyle),
          TextButton(
              child: const Text("Discover"),
              onPressed: () {
                switchPage(Bodies.DISCOVER);
              },
              style: actionButtonStyle),
          TextButton(
              child: const Text("Downloads"),
              onPressed: () {
                switchPage(Bodies.DOWNLOADS);
              },
              style: actionButtonStyle),
          TextButton(
              child: const Text("Settings"),
              onPressed: () {
                switchPage(Bodies.SETTINGS);
              },
              style: actionButtonStyle),
        ],
      ),
      body: bodyPages[pageIndex.index],
    );
  }

  void switchPage(Bodies newIndex) {
    setState(() {
      pageIndex = newIndex;
    });
  }
}
