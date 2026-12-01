function booking() {
    const nama = document.getElementById("nama").value;
    const ruangan = document.getElementById("ruangan").value;
    const tanggal = document.getElementById("tanggal").value;

    if (nama === "" || ruangan === "" || tanggal === "") {
        alert("Data harus diisi");
    } else {
        alert("Peminjaman berhasil diajukan");
    }
}