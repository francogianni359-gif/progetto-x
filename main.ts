scene.onOverlapTile(SpriteKind.Player, assets.tile`transparency16`, function (sprite, location) {
    game.gameOver(false)
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.stairLarge, function (sprite, location) {
    game.gameOver(true)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    game.gameOver(false)
})
let movimentto = 0
scene.setBackgroundColor(9)
tiles.setCurrentTilemap(tilemap`livello1`)
let packman = sprites.create(img`
    . . . . 5 5 5 5 5 5 5 . . . . 
    . . . 5 5 5 5 5 5 5 5 5 . . . 
    . . 5 5 5 5 5 5 5 5 5 . . . . 
    . 5 5 5 5 5 5 5 5 5 . . . . . 
    5 5 5 5 5 5 5 5 5 . . . . . . 
    5 5 5 5 5 5 5 5 . . . . . . . 
    5 5 5 5 5 5 5 . . . . . . . . 
    5 5 5 5 5 5 . . . . . . . . . 
    5 5 5 5 5 5 5 . . . . . . . . 
    5 5 5 5 5 5 5 5 . . . . . . . 
    5 5 5 5 5 5 5 5 5 . . . . . . 
    . 5 5 5 5 5 5 5 5 5 . . . . . 
    . . 5 5 5 5 5 5 5 5 5 . . . . 
    . . . 5 5 5 5 5 5 5 5 5 . . . 
    . . . . 5 5 5 5 5 5 5 . . . . 
    `, SpriteKind.Player)
tiles.placeOnTile(packman, tiles.getTileLocation(1, 1))
scene.cameraFollowSprite(packman)
controller.moveSprite(packman, 100, 100)
let fantasma_packman = sprites.create(assets.image`fantasma packman`, SpriteKind.Enemy)
game.onUpdate(function () {
    if (packman.vx == 0 && packman.vy == 0) {
        movimentto = 0
        animation.stopAnimation(animation.AnimationTypes.All, packman)
    } else {
        if (movimentto == 0) {
            let mosca_malvagia: Sprite = null
            movimentto = 1
            animation.runImageAnimation(
            packman,
            [img`
                . . . . 5 5 5 5 5 5 5 . . . . 
                . . . 5 5 5 5 5 5 5 5 5 . . . 
                . . 5 5 5 5 5 5 5 5 5 1 . . . 
                . 5 5 5 5 5 5 5 5 5 . . . . . 
                5 5 5 5 5 5 5 5 5 1 . . . . . 
                5 5 5 5 5 5 5 5 . . . . . . . 
                5 5 5 5 5 5 5 1 . . . . . . . 
                5 5 5 5 5 5 . . . . . . . . . 
                5 5 5 5 5 5 5 1 . . . . . . . 
                5 5 5 5 5 5 5 5 . . . . . . . 
                5 5 5 5 5 5 5 5 5 1 . . . . . 
                . 5 5 5 5 5 5 5 5 5 . . . . . 
                . . 5 5 5 5 5 5 5 5 5 1 . . . 
                . . . 5 5 5 5 5 5 5 5 5 . . . 
                . . . . 5 5 5 5 5 5 5 . . . . 
                `,img`
                . . . . 5 5 5 5 5 5 5 . . . . 
                . . . 5 5 5 5 5 5 5 5 5 . . . 
                . . 5 5 5 5 5 5 5 5 5 5 5 . . 
                . 5 5 5 5 5 5 5 5 5 5 5 5 5 . 
                5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 
                5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 
                5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 
                5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 
                5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 
                5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 
                5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 
                . 5 5 5 5 5 5 5 5 5 5 5 5 5 . 
                . . 5 5 5 5 5 5 5 5 5 5 5 . . 
                . . . 5 5 5 5 5 5 5 5 5 . . . 
                . . . . 5 5 5 5 5 5 5 . . . . 
                `],
            200,
            true
            )
            animation.runImageAnimation(
            mosca_malvagia,
            [img`
                . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . 
                . . . . . e e e e e . . . . . 
                . . . . e e e e e e e . . . . 
                . . . . e e 3 3 3 e e . . . . 
                . . . . . 3 f 3 f 3 . . . . . 
                . . . . . 3 3 3 3 3 . . . . . 
                . . . . . 3 f f f 3 . . . . . 
                . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . 
                `,img`
                . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . 
                . . . . . e e e e e . . . . . 
                . . . . e e e e e e e . . . . 
                . . . . e e 3 3 3 e e . . . . 
                . . . . . 3 f 3 f 3 . . . . . 
                . . . . . 3 3 3 3 3 . . . . . 
                . . . . . 3 f f f 3 . . . . . 
                . . . . . . f f f . . . . . . 
                . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . 
                `,img`
                . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . 
                . . . . . e e e e e . . . . . 
                . . . . e e e e e e e . . . . 
                . . . . e e 3 3 3 e e . . . . 
                . . . . . 3 f 3 f 3 . . . . . 
                . . . . . 3 3 3 3 3 . . . . . 
                . . . . . 3 f f f 3 . . . . . 
                . . . . . . f f f . . . . . . 
                . . . . . . f f f . . . . . . 
                . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . 
                `,img`
                . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . 
                . . . . . e e e e e . . . . . 
                . . . . e e e e e e e . . . . 
                . . . . e e 3 3 3 e e . . . . 
                . . . . . 3 f 3 f 3 . . . . . 
                . . . . . 3 3 3 3 3 . . . . . 
                . . . . . 3 f f f 3 . . . . . 
                . . . . . . f f f . . . . . . 
                . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . 
                `,img`
                . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . 
                . . . . . e e e e e . . . . . 
                . . . . e e e e e e e . . . . 
                . . . . e e 3 3 3 e e . . . . 
                . . . . . 3 f 3 f 3 . . . . . 
                . . . . . 3 3 3 3 3 . . . . . 
                . . . . . 3 f f f 3 . . . . . 
                . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . 
                `],
            200,
            true
            )
        }
    }
})
