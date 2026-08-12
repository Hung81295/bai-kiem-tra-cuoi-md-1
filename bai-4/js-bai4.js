class CongNhan {
  constructor(stt, hoTen, ngaySinh, diaChi, luong, chucVu) {
    this.stt = stt;
    this.hoTen = hoTen;
    this.ngaySinh = ngaySinh;
    this.diaChi = diaChi;
    this.luong = luong;
    this.chucVu = chucVu;
  }
}

let danhSachCongNhan = [
  new CongNhan(1, "Trình Văn E", "01/02/2000", "Phú Thọ", "20,000,000đ", "Giám đốc"),
  new CongNhan(2, "Lê Văn B", "02/03/2000", "Phú Thọ", "15,000,000đ", "Trưởng phòng"),
  new CongNhan(3, "Lê Văn C", "03/04/2000", "Phú Thọ", "10,000,000đ", "Nhân viên"),
  new CongNhan(4, "Nguyễn Văn Á", "05/06/2000", "Thái Bình", "10,000,000đ", "Công nhân"),
  new CongNhan(5, "Nguyễn Thị Mầu", "07/08/2000", "Sóc Trăng", "10,000,000đ", "Công nhân")
];
danhSachCongNhan.sort(function (a, b) {
  return a.hoTen.localeCompare(b.hoTen);
});
let chuoiHtml = "";

chuoiHtml += `
   <table>
      <thead>
        <tr>
           <th>STT</th>
           <th>Họ Tên</th>
           <th>Ngày Tháng Năm Sinh</th>
           <th>Địa Chỉ</th>
           <th>Lương</th>
           <th>Chức Vụ</th>
        </tr>

      </thead>
   <tbody>
  `;
for (let congNhan of danhSachCongNhan) {
  chuoiHtml += `

    <tr>
          <td>${congNhan.stt}</td>
          <td>${congNhan.hoTen}</td>
          <td>${congNhan.ngaySinh}</td>
          <td>${congNhan.diaChi}</td>
          <td>${congNhan.luong}</td>
          <td>${congNhan.chucVu}</td>
    </tr>

   `;
}
chuoiHtml += `
    </tbody>
   </table>`;

document.getElementById("danhSachCN").innerHTML = chuoiHtml;
