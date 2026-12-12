// KARANLIK YETIMHANE - MakeCode Arcade korku oyunu
// JavaScript sekmesine komple yapistir.
// (Arcade yazi tipi Turkce harfleri bozabildigi icin yazilar ozellikle harfsiz yazildi)

namespace SpriteKind {
    export const Esya = SpriteKind.create()
    export const Hayalet = SpriteKind.create()
    export const Kapi = SpriteKind.create()
    export const Sahte = SpriteKind.create()
}

let oyuncu: Sprite = null
let hayalet: Sprite = null
let oda = 0
let mum = 0
let anahtarVar = false
let gunlukVar = false
let notVar = false
let oyunBitti = false
let gecis = false
let sahteMesgul = false
let gordu = [false, false, false, false]

let girisMetni = [
    "GIRIS HOLU. Toz, nem ve curumus ahsap kokusu. Pencereden ay isigi sizar.",
    "YEMEKHANE. Masalarda yillardir yenmemis yemekler... ama tabaklar yeni dolmus gibi.",
    "YATAKHANE. Yataklarin hepsi bos. Ama carsaflar sicak.",
    "BODRUM. Kapi arkandan kapandi. Duvarlarda tirnak izleri var. Biri seni izliyor."
]

let sesler = [
    "Arkandan nefes sesi geldi...",
    "Biri adini fisildadi.",
    "Tavanda ayak sesleri...",
    "Kapi gicirdadi. Ama burada kapi yok.",
    "Bir cocuk kahkahasi. Cok yakindan."
]

// ---------- RESIMLER ----------
function oyuncuImg(): Image {
    return img`
        ..dddd..
        .dddddd.
        .d1dd1d.
        ..dddd..
        .cccccc.
        .cccccc.
        ..c..c..
        ..e..e..
    `
}

function hayaletImg(): Image {
    return img`
        .....111111.....
        ....11111111....
        ...1111111111...
        ..111111111111..
        ..11ff1111ff11..
        ..1f2f1111f2f1..
        ..11ff1111ff11..
        ..111111111111..
        ..11111ff11111..
        ..1111ffff1111..
        ..11111ff11111..
        ..111111111111..
        ..111111111111..
        ..11.111111.11..
        ..1...1111...1..
        ......1..1......
    `
}

function kagitImg(): Image {
    return img`
        ..1111..
        .111111.
        .1f1f11.
        .111111.
        .1f1f11.
        .111111.
        ..1111..
        ........
    `
}

function gunlukImg(): Image {
    return img`
        .eeeeee.
        .e2222e.
        .eeeeee.
        .e1111e.
        .eeeeee.
        .e1111e.
        .eeeeee.
        ........
    `
}

function anahtarImg(): Image {
    return img`
        ...55...
        ..5555..
        ...55...
        ...5....
        ...55...
        ...5....
        ...55...
        ........
    `
}

function mumImg(): Image {
    return img`
        ...44...
        ...55...
        ...11...
        ...11...
        ...11...
        ...11...
        ..1111..
        ........
    `
}

// ---------- ODA CIZIMI ----------
function odaCiz(n: number) {
    let bg = image.create(160, 120)
    bg.fill(15)
    if (n >= 0) {
        if (n == 3) {
            bg.fillRect(0, 20, 160, 100, 12)
            bg.fillCircle(40, 85, 10, 2)
            bg.fillCircle(115, 60, 14, 2)
            bg.fillCircle(90, 100, 8, 2)
            bg.fillRect(0, 0, 160, 20, 15)
        } else {
            bg.fillRect(0, 0, 160, 20, 12)
            bg.fillRect(0, 20, 160, 100, 14)
            bg.fillRect(20, 4, 20, 12, 9)
            bg.fillRect(120, 4, 20, 12, 9)
        }
        if (n == 0) {
            bg.fillRect(62, 20, 36, 100, 2)
        }
        if (n == 1) {
            bg.fillRect(25, 48, 110, 22, 13)
            bg.fillRect(30, 70, 6, 14, 13)
            bg.fillRect(124, 70, 6, 14, 13)
        }
        if (n == 2) {
            bg.fillRect(12, 28, 34, 16, 1)
            bg.fillRect(62, 28, 34, 16, 1)
            bg.fillRect(112, 28, 34, 16, 1)
            bg.fillRect(12, 96, 34, 16, 1)
            bg.fillRect(112, 96, 34, 16, 1)
        }
    }
    scene.setBackgroundImage(bg)
}

// ---------- YARDIMCI FONKSIYONLAR ----------
function esyaYarat(im: Image, id: number, x: number, y: number) {
    let e = sprites.create(im, SpriteKind.Esya)
    e.setPosition(x, y)
    e.data = id
}

function kapiYarat(x: number, hedef: number) {
    let im = image.create(6, 30)
    im.fill(14)
    im.fillRect(1, 1, 4, 28, 12)
    im.setPixel(4, 15, 5)
    let k = sprites.create(im, SpriteKind.Kapi)
    k.setPosition(x, 70)
    k.data = hedef
}

function cikisYarat() {
    let im = image.create(30, 8)
    im.fill(1)
    im.fillRect(1, 1, 28, 6, 5)
    let k = sprites.create(im, SpriteKind.Kapi)
    k.setPosition(80, 24)
    k.data = -1
}

function kilitli(mesaj: string) {
    gecis = true
    if (oyuncu.x > 80) {
        oyuncu.x -= 14
    } else {
        oyuncu.x += 14
    }
    oyuncu.sayText(mesaj, 1800, false)
    pause(1800)
    gecis = false
}

function odaKur(n: number, soldan: boolean) {
    gecis = true
    sprites.destroyAllSpritesOfKind(SpriteKind.Esya)
    sprites.destroyAllSpritesOfKind(SpriteKind.Kapi)
    sprites.destroyAllSpritesOfKind(SpriteKind.Hayalet)
    oda = n
    odaCiz(n)
    oyuncu.setPosition(soldan ? 16 : 140, 80)
    if (n < 3) {
        kapiYarat(157, n + 1)
    }
    if (n == 0) {
        kapiYarat(3, -2)
    } else if (n < 3) {
        kapiYarat(3, n - 1)
    }
    if (n == 0 && !notVar) {
        esyaYarat(kagitImg(), 1, 80, 90)
    }
    if (n == 1 && !anahtarVar) {
        esyaYarat(anahtarImg(), 2, 100, 90)
    }
    if (n == 2 && !gunlukVar) {
        esyaYarat(gunlukImg(), 3, 60, 70)
    }
    if (n == 3) {
        esyaYarat(mumImg(), 5, 40, 40)
        esyaYarat(mumImg(), 5, 120, 100)
        esyaYarat(mumImg(), 5, 110, 38)
    }
    if (!gordu[n]) {
        gordu[n] = true
        game.showLongText(girisMetni[n], DialogLayout.Bottom)
    }
    gecis = false
    if (n == 3) {
        control.runInParallel(function () {
            pause(2500)
            if (oda == 3 && !oyunBitti) {
                music.siren.play()
                scene.cameraShake(4, 800)
                hayalet = sprites.create(hayaletImg(), SpriteKind.Hayalet)
                hayalet.setPosition(150, 30)
                hayalet.follow(oyuncu, 28)
                oyuncu.sayText("O geliyor!", 1500, false)
            }
        })
    }
}

// ---------- SAHTE KORKU (cikacak gibi olur ama cikmaz) ----------
function sahteKorku() {
    sahteMesgul = true
    controller.moveSprite(oyuncu, 0, 0)
    oyuncu.setVelocity(0, 0)
    oyuncu.setPosition(50, 70)
    sprites.destroyAllSpritesOfKind(SpriteKind.Kapi)
    odaCiz(-1)
    music.powerDown.play()
    pause(1500)
    oyuncu.sayText("Isiklar... sondu mu?", 1800, false)
    pause(2200)
    // karanlikta iki goz beliriyor
    let golgeIm = image.create(14, 28)
    golgeIm.fill(15)
    golgeIm.fillRect(3, 6, 2, 2, 1)
    golgeIm.fillRect(9, 6, 2, 2, 1)
    let golge = sprites.create(golgeIm, SpriteKind.Sahte)
    golge.setPosition(150, 70)
    golge.setVelocity(-8, 0)
    for (let i = 0; i < 5; i++) {
        music.thump.playUntilDone()
        pause(900 - i * 150)
    }
    // aniden kosmaya baslar
    golge.setVelocity(-160, 0)
    let t = 0
    while (golge.x - oyuncu.x > 14 && t < 300) {
        pause(10)
        t += 1
    }
    // tam yuzune gelir... ve durur
    golge.setVelocity(0, 0)
    music.stopAllSounds()
    scene.cameraShake(6, 400)
    pause(3000)
    // isik gelir, gercek ortaya cikar
    odaCiz(2)
    let palto = image.create(14, 28)
    palto.fill(12)
    palto.fillRect(0, 0, 14, 3, 14)
    palto.fillRect(3, 6, 2, 2, 1)
    palto.fillRect(9, 6, 2, 2, 1)
    golge.setImage(palto)
    music.baDing.play()
    oyuncu.sayText("Sadece bir palto... duymeler gozmus.", 2500, false)
    pause(2800)
    oyuncu.sayText("Ama bu odada palto yoktu.", 2500, false)
    pause(2800)
    golge.destroy()
    kapiYarat(157, 3)
    kapiYarat(3, 1)
    controller.moveSprite(oyuncu, 70, 70)
    sahteMesgul = false
}

// ---------- OLUM VE FINAL ----------
function olum() {
    if (oyunBitti) {
        return
    }
    oyunBitti = true
    controller.moveSprite(oyuncu, 0, 0)
    sprites.destroyAllSpritesOfKind(SpriteKind.Hayalet)
    sprites.destroyAllSpritesOfKind(SpriteKind.Esya)
    sprites.destroyAllSpritesOfKind(SpriteKind.Kapi)
    oyuncu.destroy()
    let y = image.create(160, 120)
    y.fill(15)
    y.fillCircle(80, 60, 55, 1)
    y.fillCircle(58, 48, 15, 15)
    y.fillCircle(102, 48, 15, 15)
    y.fillCircle(58, 48, 4, 2)
    y.fillCircle(102, 48, 4, 2)
    y.fillRect(52, 82, 56, 26, 15)
    for (let i = 0; i < 7; i++) {
        y.fillRect(54 + i * 8, 82, 4, 8, 1)
    }
    scene.setBackgroundImage(y)
    scene.cameraShake(8, 1500)
    music.bigCrash.playUntilDone()
    pause(1200)
    game.showLongText("Seni buldu. Artik sen de bu yetimhanenin bir parcasisin. Duvardaki tirnak izlerine seninkiler de eklendi.", DialogLayout.Bottom)
    game.over(false)
}

function final() {
    oyunBitti = true
    controller.moveSprite(oyuncu, 0, 0)
    sprites.destroyAllSpritesOfKind(SpriteKind.Hayalet)
    music.powerUp.playUntilDone()
    game.showLongText("Son mum da yandi. Bodrumun cikis kapisi acildi ve sisli bahceye kostun. Arkana bakmadin.", DialogLayout.Bottom)
    game.showLongText("Kapida Elif duruyordu. Kardesin. Sag salim. Gulumsuyordu. Ama ay isiginda yerde golgesi yoktu.", DialogLayout.Bottom)
    scene.setBackgroundColor(15)
    oyuncu.destroy()
    sprites.destroyAllSpritesOfKind(SpriteKind.Esya)
    sprites.destroyAllSpritesOfKind(SpriteKind.Kapi)
    scene.setBackgroundImage(image.create(160, 120))
    pause(2500)
    // son sahte korku: hicbir sey olmaz
    music.thump.playUntilDone()
    pause(1500)
    music.thump.playUntilDone()
    pause(3500)
    game.showLongText("Elif fisildadi: Bodrumdaki kiz kimsenin yuzunu geri vermiyor. Sadece odunc veriyor.", DialogLayout.Bottom)
    game.splash("SON...", "mu?")
    game.over(true)
}

// ---------- OLAYLAR ----------
sprites.onOverlap(SpriteKind.Player, SpriteKind.Kapi, function (sprite, otherSprite) {
    if (gecis || oyunBitti || sahteMesgul) {
        return
    }
    let hedef: number = otherSprite.data
    if (hedef == -1) {
        final()
        return
    }
    if (hedef == -2) {
        kilitli("Giris kapisi arkandan kilitlendi. Cikis yok.")
        return
    }
    if (hedef == 3 && !anahtarVar) {
        kilitli("Bodrum kapisi kilitli. Bir anahtar lazim.")
        return
    }
    odaKur(hedef, hedef > oda)
})

sprites.onOverlap(SpriteKind.Player, SpriteKind.Esya, function (sprite, otherSprite) {
    let id: number = otherSprite.data
    otherSprite.destroy()
    if (id == 1) {
        notVar = true
        game.showLongText("Yirtik bir not: Cocuklar her gece 03:00'te koridorda yuruyen birini duyuyordu. Mudire hepsine ruya dedi. Sonra cocuklar teker teker azaldi.", DialogLayout.Bottom)
    } else if (id == 2) {
        anahtarVar = true
        music.baDing.play()
        game.showLongText("Masanin altinda pasli bir anahtar. Uzerinde kanla yazilmis tek kelime: BODRUM.", DialogLayout.Bottom)
    } else if (id == 3) {
        gunlukVar = true
        game.showLongText("Elif'in gunlugu: Bodrumdaki kiz kendi yuzunu kaybetmis. Simdi bizimkini istiyor. Uc mum yakilirsa kapi acilir. Kapi acilinca arkana bakma.", DialogLayout.Bottom)
        control.runInParallel(function () {
            sahteKorku()
        })
    } else if (id == 5) {
        mum += 1
        music.baDing.play()
        if (hayalet) {
            hayalet.follow(oyuncu, 28 + mum * 14)
        }
        if (mum >= 3) {
            cikisYarat()
            oyuncu.sayText("Cikis acildi! Yukari!", 2000, false)
        } else {
            oyuncu.sayText("Mum " + mum + "/3", 1200, false)
        }
    }
})

sprites.onOverlap(SpriteKind.Player, SpriteKind.Hayalet, function (sprite, otherSprite) {
    olum()
})

// Odalarda ara sira sahte korku: ses gelir ama hicbir sey cikmaz
game.onUpdateInterval(12000, function () {
    if (oyunBitti || sahteMesgul || gecis || oda > 2) {
        return
    }
    if (Math.percentChance(60)) {
        music.knock.play()
        scene.cameraShake(2, 500)
        oyuncu.sayText(sesler._pickRandom(), 2000, false)
    }
})

// ---------- BASLANGIC ----------
scene.setBackgroundColor(15)
game.splash("KARANLIK YETIMHANE", "Baslamak icin A")
game.showLongText("1987. Sisli bir gece. Kardesin Elif, terk edilmis Solgun Cicek Yetimhanesi'ne girdi ve bir daha cikmadi.", DialogLayout.Bottom)
game.showLongText("Sen de iceri girdin. Kapi arkandan kilitlendi. Isiklar titriyor. Elif'i bul... ve sag cik.", DialogLayout.Bottom)
oyuncu = sprites.create(oyuncuImg(), SpriteKind.Player)
oyuncu.setStayInScreen(true)
controller.moveSprite(oyuncu, 70, 70)
odaKur(0, true)
