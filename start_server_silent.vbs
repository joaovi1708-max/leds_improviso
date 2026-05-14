Set WshShell = CreateObject("WScript.Shell")

WshShell.CurrentDirectory = _
WshShell.ExpandEnvironmentStrings("%USERPROFILE%\Documents\projetos\leds\leds_front\dist")

WshShell.Run _
"""%USERPROFILE%\AppData\Local\Programs\Python\Python313\python.exe"" -m http.server 5500 --bind 127.0.0.1", _
0, False
