WEBSITE BAI GIANG TUONG TAC - HOA HOC 10
========================================

CAC FILE TRONG GOI
- index.html: giao dien website.
- style.css: giao dien mau tim, toi uu dien thoai.
- app.js: video tu dung, cau hoi, am thanh, tinh tien do va gui ket qua.
- Code.gs: ma Google Apps Script de luu ket qua vao Google Sheets.
- assets/lesson.mp4: video bai giang goc.
- assets/correct.mp3: am thanh khi tra loi dung.
- assets/wrong.wav: am thanh khi tra loi sai.

CAU HOI / MOC THOI GIAN / DAP AN (doc tu file DOCX nguoi dung cung cap)
Cau 1 - 01:21 - D
Cau 3 - 02:23 - B
Cau 4 - 03:21 - A
Cau 5 - 03:43 - C
Cau 6 - 04:16 - C
Cau 7 - 05:27 - B
Cau 8 - 05:59 - A
Luu y: tai lieu goc khong co Cau 2; giu nguyen so thu tu trong tai lieu.

BUOC A - TAO GOOGLE SHEETS
1. Tao mot Google Sheets moi, dat ten tuy y, vi du: Ket qua bai hoc Hoa 10.
2. Mo Tien ich mo rong (Extensions) > Apps Script.
3. Xoa ma mau va dan toan bo noi dung file Code.gs.
4. Luu du an. Chon ham setup tren thanh cong cu va bam Run (Chay).
5. Cap quyen theo huong dan cua Google. Quay lai Sheets, kiem tra da co tab Ket_qua_hoc_tap.

BUOC B - KET NOI WEBSITE VOI SHEETS
1. Trong Apps Script chon Trien khai (Deploy) > Lan trien khai moi (New deployment).
2. Chon loai Web app.
3. Execute as / Thuc thi voi: Me (tai khoan cua ban).
4. Who has access / Ai co quyen truy cap: Anyone (Bat ky ai).
5. Bam Deploy va sao chep URL ket thuc bang /exec.
6. URL Apps Script da duoc tich hop san trong app.js. Neu ban tao mot ban deploy moi, hay thay URL GAS_WEB_APP_URL bang URL /exec moi.
7. Luu app.js.

BUOC C - DANG WEBSITE LEN GITHUB PAGES
1. Giai nen ZIP nay.
2. Tao repository GitHub moi, chon Public.
3. Tai len cac file va thu muc: index.html, style.css, app.js, Code.gs, README.txt va thu muc assets (gom ca 3 tep media). Khong doi ten hoac tach roi thu muc assets.
4. Commit changes.
5. Vao Settings > Pages.
6. Build and deployment: Deploy from a branch; Branch: main; Folder: /(root); Save.
7. Cho GitHub Pages xuat ban, sau do lay duong dan website co dang https://TEN-TAI-KHOAN.github.io/TEN-REPOSITORY/.
8. Mo thu tren Android va iPhone; nhap ho ten/lop, phat video va thu tat ca cac cau hoi.
9. Gui mot duong link Pages duy nhat vao nhom Zalo.

LUU Y KY THUAT
- Website khong yeu cau hoc sinh dang nhap tai khoan, khong can cai app.
- Hoc sinh bat buoc nhap ho ten va lop truoc khi vao bai.
- Video khong hien thanh tua native; tua bo qua cau hoi bi chan. Tra loi sai se phat sai.wav, lui 10 giay va hoi lai tai moc cu. Phai tra loi dung moi hoc tiep.
- Tren iPhone, trinh duyet chi cho phep phat video sau thao tac cham cua nguoi dung; vi vay hoc sinh can bam nut Phat bai giang.
- De bao ve du lieu, chi thu thap ho ten, lop, ket qua, thoi gian hoc va thong tin trinh duyet. Ai co URL Google Sheet co the xem du lieu neu duoc chia se; khong chia se Sheet cong khai.
- GitHub Pages phuc vu tep tinh; Apps Script xu ly viec ghi du lieu. Khong dua thong tin dang nhap Google cua giao vien vao website.
- Neu sua ma Code.gs sau nay, can Deploy > Manage deployments > Edit > New version de cap nhat Web App.
