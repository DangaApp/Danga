import 'package:flutter/material.dart';

import './screens/library_page/library_page.dart';
import './screens/downloads_page/downloads_page.dart';
import './screens/settings_page/settings_page.dart';
import './widgets/sideLayout.dart';

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      debugShowCheckedModeBanner: false,
      title: 'Danga',
      theme: ThemeData(
        primarySwatch: Colors.blue,
      ),
      home: const MyHomePage(title: 'Danga'),
    );
  }
}

class MyHomePage extends StatefulWidget {
  const MyHomePage({Key? key, required this.title}) : super(key: key);

  final String title;

  @override
  State<MyHomePage> createState() => _MyHomePageState();
}

class _MyHomePageState extends State<MyHomePage> {
  Widget currentPage = const LibraryPage();

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text(widget.title),
      ),
      body: Row(
        children: [
          SideLayout(),
          Expanded(flex: 8, child: currentPage),
        ],
      ),
    );
  }

  void changePage(Widget newPage) {
    setState(() {
      currentPage = newPage;
    });
  }
}
