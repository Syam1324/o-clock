const tulisan = document.getElementById('jam')

function update() {
    const waktu = new Date()

    let jam = waktu.getHours()
    let menit = waktu.getMinutes()
    let detik = waktu.getSeconds()

    jam = jam.toString().padStart(2, '0')
    menit = menit.toString().padStart(2, '0')
    detik = detik.toString().padStart(2, '0')

    tulisan.textContent = `${jam}:${menit}:${detik}`
}

setInterval(update, 1000)
update()