$(function() {
    var windowW = $('.gameBase').width();
    var windowH = $('.gameBase').height();
    var mobo = $('.mobo');
    var moboW = mobo.width();
    var moboLeft = mobo.position().left;
    var moboTop = mobo.position().top;
    var moboSpeed = 2000;
    var moboNewSpeed = moboSpeed;
    var cakeRandomNum = 10;
    var cakeItem = '<div class="cake"><img style="width:100%;" src="images/cake.png"></div>';
    var cakeMoveSpeed = 3000;
    var playerDir = new Array;
    var boxDir = new Array;
    var player = $('.player');
    var playerLeft = player.position().left;
    var score = parseInt($('.scoreNum').text());
    var gameTime = 30000;
    var gameMove;

    function impactTest() {

        $.each($('.cake'), function() {
            playerDir[0] = player.position().top; //上
            playerDir[1] = player.position().left; //左
            playerDir[2] = player.position().top + player.height(); //下
            playerDir[3] = player.position().left + player.width(); //右

            boxDir[0] = $(this).position().top; //上
            boxDir[1] = $(this).position().left; //左
            boxDir[2] = $(this).position().top + $(this).height(); //下
            boxDir[3] = $(this).position().left + $(this).width(); //右

            if (playerDir[3] > boxDir[1] && playerDir[1] < boxDir[1] || playerDir[1] > boxDir[1] && playerDir[3] < boxDir[3] || playerDir[1] < boxDir[3] && playerDir[3] > boxDir[3]) { //左右重疊測試

                if (playerDir[0] < boxDir[2] && playerDir[2] > boxDir[2] || playerDir[0] < boxDir[0] && playerDir[2] > boxDir[0] || playerDir[0] < boxDir[2] && playerDir[2] > boxDir[0]) { //上下重疊測試                

                    $('.scoreNum').text( score + 1)
                    score = parseInt($('.scoreNum').text());
                    console.log('碰撞')
                    $(this).remove()


                }
            }



        }); //$.each
    }

    function moboGoLeft() {
        mobo.removeClass('dirRight');
        mobo.animate({ left: 0 }, moboNewSpeed, function() {
            checkMoboDir()

        })

    }

    function moboGoRight() {
        mobo.addClass('dirRight');
        mobo.animate({ left: windowW - moboW }, moboNewSpeed, function() {
            checkMoboDir()
        })

    }


    function checkMoboDir() {
        moboLeft = mobo.position().left;
        moboNewSpeed = Math.floor(Math.random() * moboSpeed) + 1000

        if (moboLeft == 0) {
            moboGoRight();
        } else {
            moboGoLeft();

        }
    }


    


    function inputCake() {
        moboLeft = mobo.position().left;

        if (Math.floor(Math.random() * cakeRandomNum) == 0) {
            $(cakeItem).css('left', moboLeft).css('top', 50).animate({ top: windowH }, cakeMoveSpeed).appendTo('.gameBase').queue(function() {
                if ($(this).position().top >= windowH) {
                    this.remove();
                }
            });

        }
        impactTest();
    }


    function gameEnd(){
        $('.endScoreNum').text(score)
        $('.endBase').fadeIn()
    }

    function gameStart() {
        inputCake();

        if( gameTime <= 0 ){
            clearTimeout(gameMove);
            gameEnd();
        }else{
            gameTime = gameTime -100;
            $('.timeNum').text( Math.floor(gameTime/1000))
        
        }

        

        
    }

    $('.gameStartButton').click(function(){
        
        $('.coverBase').fadeOut(800);
        $('.gameBase').fadeIn(800);
        checkMoboDir();
        gameMove = setInterval(gameStart, 100)

    
    })
    
    $('.gameStartButton2').click(function(){
        
        window.location.reload();

    
    })


    var moveDir;

    function playerMoveDir(dir) {

        switch (dir) {
            case 'left':
                moveDir = -20;
                break;
            case 'right':
                moveDir = 20;
                break;
            default:
        }


        $('.player img').attr('src','images/playerMove.gif');
        

        // var movetime = setInterval(function(){
            playerLeft = $('.player').position().left;
            $('.player').stop(true, false).animate({ left: playerLeft + moveDir }, 500 ,function(){
                $('.player img').attr('src','images/player.png');
            })
         //}, 500)

        
        impactTest();


       
    }



    document.onkeydown = function(e) {
        var isie = (document.all) ? true : false;
        var key;
        if (isie) {
            key = window.event.keyCode;
        } else {
            key = e.which;
        }
        if (key == 37) {
            playerMoveDir('left')
        }
        /*
        if (key == 38) {
            alert('top');
        }*/
        if (key == 39) {
            playerMoveDir('right')
        }
        /*
        if (key == 40) {
            alert('down');
        }*/
    };


    $('.goRight').click(function(){
        playerMoveDir('right')
    })
    $('.goLeft').click(function(){
        playerMoveDir('left')
    })




   
})