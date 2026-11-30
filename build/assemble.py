import subprocess,os
D=os.path.dirname(os.path.abspath(__file__))+'/'
subprocess.run(['python3',D+'mkfeatures.py'],check=True,capture_output=True)
h=open(D+'head.md').read();t=open(D+'table.md').read();c=open(D+'counts.md').read()
tail='''

## 8. Counts

'''+c+'''
Many + frequent controls are all code. Most occasional and few-user controls are code too, because they were hand-built before the rule changed (kept, per the rule) or pass the filter (pickers you must see, continuous manipulation, exact file output, live modes). Work done after the rule went to AI (Task, Unify Sibling Topic Length, Customize Style, Map Refine, Reorganize) or to a local equivalent (Gantt Chart, Navigation Panel, Attachment, Audio Note, File Cache, Share, Set File Password).

## 9. Gaps and limits

- GAP count is 0: every control Xmind shows is CODE, AI, LOCAL, or NO only where it needs a server or other people (Upgrade, News, Feedback, Evernote, share links / collaboration).
- Stated limits: Set File Password writes an encrypted copy in our own format (AES-256-GCM with a PBKDF2 key); only this app opens it, and the dialog says Xmind can't. Free-position offsets, end arrows, notes-under-topic and the other new display options live in this app's storage and backups but are not written into .xmind files. Palettes, fonts, stickers and illustrations are our own, not Xmind's artwork.
- Not verified in the real installed window: the native Mac menu bar (tested with a stubbed desktop API only).

## 10. Files and migration

Open: .xmind (both content.json and legacy content.xml, every sheet), FreeMind .mm, OPML, Markdown, Word .docx, TextBundle, plain text, our JSON backup, our encrypted copy (with its password). Save: back to the same .xmind (unknown fields and attachments kept, clean round trip), Save As, Export PNG, JPEG, SVG, PDF, Markdown, Word, Excel, PowerPoint (Pitch), OPML, TextBundle, Excel (Task), Calendar (Task), FreeMind, plain text, JSON backup. Imported content is sanitized by field type at every entry point.
'''
extra='\n'+open(D+'qa_matrix.md').read().rstrip()+'\n'+(open(D+'r3_matrix.md').read().rstrip()+'\n' if os.path.exists(D+'r3_matrix.md') else '')+'\n'+open(D+'qa_note.md').read()
open('$STORE_REPO/apps/mind-map/FEATURES.md','w').write(h+t+tail+extra);print('ok')
