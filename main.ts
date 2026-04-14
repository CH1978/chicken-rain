player.onChat("小雞風暴", function (ChickenNum) {
    for (let index = 0; index < ChickenNum; index++) {
        mobs.spawn(CHICKEN, pos(0, 0, 0))
    }
    player.say("" + ChickenNum + "隻小雞！馬上就來！")
})
