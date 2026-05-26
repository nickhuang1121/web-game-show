$(function() {
    var game = {
        stage: $('.contentBase'),
        time: 500,
        fireSpeed: 200,
        bulletFlySpeed: 800,
        bulletType: 1,
        bulletType2Num: 100,
        buffBulletFlySpeedUpNum: 100
    }
    game.stage.css({
        
    })
    
    var stageSize = {
        w: game.stage.width(),
        h: game.stage.height()
    }
    var aircraft = $('<div>');
    aircraft.addClass('aircraft impactArc').css({
        width: '50px',
        height: '90px',
        position: 'absolute',
        top:'60%',
        left:'40%',
        zIndex:'2',
        background: 'url(images/aircraft.gif)'
    });
    $('body').append(aircraft)
    game.stage.mousemove(function(e) {
        sx = e.pageX;
        sy = e.pageY;
        aircraft.css({
            top: sy - 100,
            left: sx - (aircraft.width() / 2)
        })
        
    })
    game.stage.on('touchmove',function(e) {

      var touch = e.originalEvent.targetTouches[0]; 

      sy = touch.pageY;
      sx= touch.pageX;

      aircraft.css({
            top: sy - 100,
            left: sx - (aircraft.width() / 2)
        })
      });

    var playerDir = new Array;
    var boxDir = new Array;
    var sy = $('.aircraft').offset().top + $('.aircraft').height();
    var sx = $('.aircraft').offset().left + ($('.aircraft').width() /2);

    console.log()

    var impacrAims;
    var impacrSelf;
    function impactTest() {


        $.each($('.enemy'), function() {

            boxDir[0] = $(this).offset().top; //上
            boxDir[1] = $(this).offset().left; //左
            boxDir[2] = $(this).offset().top + $(this).height(); //下
            boxDir[3] = $(this).offset().left + $(this).width(); //右

            for (i = 0; i < $('.impactArc').length; i++) {
                playerDir[0] = $('.impactArc').eq(i).offset().top; //上
                playerDir[1] = $('.impactArc').eq(i).offset().left; //左
                playerDir[2] = $('.impactArc').eq(i).offset().top + $('.impactArc').eq(i).height(); //下
                playerDir[3] = $('.impactArc').eq(i).offset().left + $('.impactArc').eq(i).width(); //右

                if (playerDir[3] > boxDir[1] && playerDir[1] < boxDir[1] || playerDir[1] > boxDir[1] && playerDir[3] < boxDir[3] || playerDir[1] < boxDir[3] && playerDir[3] > boxDir[3]) { //左右重疊測試

                    if (playerDir[0] < boxDir[2] && playerDir[2] > boxDir[2] || playerDir[0] < boxDir[0] && playerDir[2] > boxDir[0] || playerDir[0] < boxDir[2] && playerDir[2] > boxDir[0]) { //上下重疊測試                


                        if($('.impactArc').eq(i).hasClass('bullet')){
                            impacrAims = 'bullet';
                        }
                        if($('.impactArc').eq(i).hasClass('aircraft')){
                            impacrAims = 'aircraft';
                        }                        


                        //console.log(impacrAims)
                        

                        if($(this).hasClass('buffBullet2')){
                             impacrSelf = 'buffBullet2';                          
                        }

                        if($(this).hasClass('buffBulletFlySpeedUp')){
                             impacrSelf = 'buffBulletFlySpeedUp';                          
                        }

                        if($(this).hasClass('enemyAircraft')){
                             impacrSelf = 'enemy';                          
                        }

                        //console.log(impacrSelf)


                        if( impacrAims == 'bullet' && impacrSelf == 'enemy'){ //子彈攻擊到敵機
                            $(this).stop(true,false).animate({top:$(this).offset().top},500 ,function(){$(this).remove()})
                            $(this).css('background','url(images/enemyBoom.gif)');
                        }


                        if( impacrAims == 'aircraft' && impacrSelf == 'enemy'){ //自己撞到敵機
                            
                        }

                        if( impacrAims == 'aircraft' && impacrSelf == 'buffBullet2'){ //自己碰到紅色增益
                            if( game.bulletType2Num == 0){
                                game.bulletType2Num = 100;
                            }

                            game.bulletType = 2;
                            $(this).remove();
                            
                        }

                        if( impacrAims == 'aircraft' && impacrSelf == 'buffBulletFlySpeedUp'){ //自己碰到藍色增益
                            game.fireSpeed = 100;                            
                            clearInterval(bulletFireSet);
                            bulletFireSet = setInterval(bullet, game.fireSpeed);
                            $(this).remove();
                            
                            
                        }




                        
                        
                       
                       
                       
                    }
                }
            }

        }); //$.each
    }

    
    var bullet = function() {
        var bullet = $('<div>');
        $('body').append(bullet)

        switch (game.bulletType){
            case 1:
                bullet.addClass('bullet impactArc').css({
                    width: '6px',
                    height: '37px',
                    position: 'absolute',
                    background: 'url(images/bullet.gif)',
                    top: sy - 100,
                    left: sx -3 
                })
                $('.bulletType').children('img').attr('src','images/ui_bullet.gif');
                $('.bulletCover .color').css('width','100%')
            break;
            case 2:
                bullet.addClass('bullet impactArc').css({
                    width: '50px',
                    height: '37px',
                    position: 'absolute',
                    background: 'url(images/bullet_2.gif)',
                    top: sy - 100,
                    left: sx - 25 
                })

                if( game.bulletType2Num > 0){
                    game.bulletType2Num = game.bulletType2Num - 1;
                    $('.bulletType').children('img').attr('src','images/ui_bullet_2.gif');
                    $('.bulletCover .color').css('width',game.bulletType2Num + '%')
                    //$('.bulletNum').children('a').text(game.bulletType2Num)
                }else{
                    game.bulletType = 1;
                }
                
                
            break;
        }

        

        bullet.stop().animate({ top: - bullet.height() }, game.bulletFlySpeed, function() { bullet.remove(); })
        impactTest()
        // impactTest();    
    }

    var enemy = function() {

        var enemy = $('<div>');
        game.stage.append(enemy)

        function inputEnemy(){
            enemy.addClass('enemy enemyAircraft').css({
                width: '50px',
                height: '90px',
                position: 'absolute',
                background: 'url(images/enemy.gif)',
                top: '-80px',
                left: Math.floor(Math.random() *400)
            })
        }

        function buffBullet2(){
            enemy.addClass('enemy buffBullet2').css({
                width: '46px',
                height: '46px',
                position: 'absolute',
                background: 'url(images/buffBullet2.gif)',
                top: '-46px',
                left: Math.floor(Math.random() *400)
            })
        }

        function buffBulletFlySpeedUp(){
            enemy.addClass('enemy buffBulletFlySpeedUp').css({
                width: '46px',
                height: '46px',
                position: 'absolute',
                background: 'url(images/buffBulletFlySpeedUp.gif)',
                top: '46px',
                left: Math.floor(Math.random() *400)
            })
        }

        switch(Math.floor(Math.random() * 10)){
            case 1:
                buffBullet2();
            break;
            case 2:
                buffBulletFlySpeedUp();
            break;
            default:
                inputEnemy();

        }

     
        
        

        enemy.stop().animate({ top: game.stage.height() + 50 }, 3000, function() { enemy.remove(); })

    }

    var bulletFireSet = setInterval(bullet, game.fireSpeed);
    var enemySet = setInterval(enemy, 800)

})