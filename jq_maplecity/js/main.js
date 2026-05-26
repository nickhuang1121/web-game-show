const player = $('.player');
const row = 3;
var mycash = 0;
var stage1 = $('.game-stage-content').eq(0).children('ul');
const lev2Start = $('.game-stage-content').eq(1).children('ul').children('li').eq(13);
const lev3Start = $('.game-stage-content').eq(2).children('ul').children('li').eq(9);
var oldPlace = 'none';
var oldStage1 = '';
var arcSkill = 0;
var arcSkillIO = 0;
var gameStart = 0;

var diceUseIng = 0;

var $step;

function tomove() {
    var roadDir = player.parent('li').attr('data-dir');

    function endStatus($pos) {

        if (arcSkill == 1) {
            $('.game-dice-content').removeClass('arcSkill ');
        };


        diceUseIng = 0;
        /*
                function hasendStatus($status) {
                    switch ($status) {
                        case 'cash':
                            mycash += 1;
                            $('.game-control-content-price span').text(mycash);
                            stage1.children('li').eq($pos).children('.cash1').addClass('effact');
                            break;
                    }; //hasendStatus

                };*/
        /*
                var $sign = stage1.children('li').eq($pos).attr('data-status');
                if ($sign !== undefined) {            
                    hasendStatus($sign);          

                } else {
                    //console.log('沒有')
                };*/



    }; //endStatus;

    function liveStatus($pos) {
        var $sign = stage1.children('li').eq($pos).attr('data-status');

        /*
                if (arcSkill == 1 && arcSkillIO == 0 && $sign == 'cash') {
                    //console.log('遊俠採到金幣')
                    mycash += 1;
                    $('.game-control-content-price span').text(mycash);
                    player.siblings('.cash1').addClass('effact');
                    arcSkillIO = 1;
                };*/


        if ($sign == 'view') {

            stage1.children('li').eq($pos).find('.view').addClass('effact')
            stage1.children('li').eq($pos).find('.view').click(function() {

                $(this).removeClass('effact')

                $(this).off('click');

            });
        };


        if ($sign == 'cash') {
            mycash += 1;
            $('.game-control-content-price span').text(mycash);
            stage1.children('li').eq($pos).children('.cash1').addClass('effact');
            stage1.children('li').eq($pos).attr('data-status', 'none')

        };

        if ($sign == 'toLev2') {
            lev2Start.append(player);
            stage1 = $('.game-stage-content').eq(1).children('ul');
        };

        if ($sign == 'toLev3') {
            lev3Start.append(player);
            stage1 = $('.game-stage-content').eq(2).children('ul');
        };

        if ($sign == 'finsh') {
            openMessage('.takeCard');
            $('.game-dice').hide();
        };

        checkDivce();
    }; //liveStatus

    switch (roadDir) {
        case 'up':
            var oldPos = player.parent('li').index();
            var newPos = oldPos - row;

            player.addClass('moveUp');

            setTimeout(function() {
                player.removeClass('moveUp').addClass('player-normal');
                stage1.children('li').eq(newPos).append(player);
                liveStatus(newPos);
                $step -= 1;
                if ($step >= 1) {

                    tomove();

                };
                if ($step == 0) { //結束時偵測金幣用                        
                    endStatus(newPos);

                };
            }, 600);

            break;
        case 'down':
            var oldPos = player.parent('li').index();
            var newPos = oldPos + row;

            player.addClass('moveDown');

            setTimeout(function() {
                player.removeClass('moveDown').addClass('player-normal');
                stage1.children('li').eq(newPos).append(player);
                liveStatus(newPos);
                $step -= 1;
                if ($step >= 1) {

                    tomove();

                };
                if ($step == 0) { //結束時偵測金幣用                        
                    endStatus(newPos);

                };
            }, 600);

            break;
        case 'right':
            var oldPos = player.parent('li').index();
            var newPos = oldPos + 1;

            player.addClass('moveRight');

            setTimeout(function() {
                player.removeClass('moveRight').addClass('player-normal');
                stage1.children('li').eq(newPos).append(player);
                liveStatus(newPos);
                $step -= 1;
                if ($step >= 1) {

                    tomove();

                };
                if ($step == 0) { //結束時偵測金幣用                        
                    endStatus(newPos);

                };
            }, 600);



            break;

        case 'left':
            var oldPos = player.parent('li').index();
            var newPos = oldPos - 1;

            player.addClass('moveLeft');

            setTimeout(function() {
                player.removeClass('moveLeft').addClass('player-normal');
                stage1.children('li').eq(newPos).append(player);
                liveStatus(newPos);
                $step -= 1;
                if ($step >= 1) {

                    tomove();

                };
                if ($step == 0) { //結束時偵測金幣用                        
                    endStatus(newPos);
                };
            }, 600);

            break;
    };



};



function ramNum(min, max) {
    return Math.floor(Math.random() * max) + min;
};


function playerControl() {
    $step = ramNum(1, 6);
    $('.game-control-content-num span').text($step)
    tomove();
};




var playerjob = 'wor';

function closeMessage(tar) {
    //console.log(tar)

    if (tar == undefined) {
        $('.game-message').fadeOut(500);
        setTimeout(function() {
            $('.game-message li').hide();
            if ($('.game-message').hasClass('fixed')) {
                $('.game-message').removeClass('fixed');
            };
        }, 500)

    } else {
        $(tar).hide();
    } //else

};

function openMessage(tar) {

    $('.game-message').find(tar).show();
    $('.game-message').fadeIn(500);
    if ($(window).width() <= 500) {
        $('.game-message').addClass('fixed')
    };


};


function playdice() {

    if (diceUseIng == 0) {
        diceUseIng = 1;
        $('.game-dice-content-point').hide();
        $('.game-dice-content-ani').fadeIn();

        $step = ramNum(1, 6);
        var $diceNum = $step;

        if (arcSkill == 1 && arcSkillIO == 0) {
            //console.log('遊俠技能OPEN')
            $step = $step * 2;
            arcSkillIO = 1;

        };

        oldPlace = stage1.children('li').eq(player.parent().index());
        oldStage1 = stage1;

        setTimeout(function() {
            $('.game-dice-content-point').children('img').attr('src', 'images/dice-' + $diceNum + '.png');
            $('.game-dice-content-point').show();
            $('.game-dice-content-ani').hide();



            $('.game-control-content-num span').text($step);

            tomove();


        }, 600)
    }

}


function startGame() {
    var tar = $('.player');
    switch (playerjob) {
        case 'wor':
            tar.css({
                'background': 'url(images/player-1-small.png)'
            });

            break;

        case 'wiz':

            tar.css({
                'background': 'url(images/player-2-small.png)'
            });

            break;

        case 'arc':
            tar.css({
                'background': 'url(images/player-3-small.png)'
            });

            break;
    }; //switch

    tar.fadeIn();
    $('.game-dice , .game-control').fadeIn();



    closeMessage();

    checkDivce();



}; //startGame()

function jobChange() {
    $('.job-change span').click(function() {
        $('.job-change span').removeClass('on');
        $(this).addClass('on');
        playerjob = $(this).attr('data-job');
        $('.job .button small').text($('.job .name p').eq($(this).index()).text());

    });

};
jobChange();



var skillIO = 0;

function skill() {
    function start() {



        switch (playerjob) {
            case 'wor':
                player.addClass('skill');
                setTimeout(function() {
                    $step = 1;
                    tomove();
                    skillIO = 1;
                    $('.game-control-content-skill').addClass('used');
                    player.removeClass('skill');

                }, 1000)


                break;

            case 'wiz':




                if (oldPlace !== 'none') {
                    player.addClass('skill');
                    setTimeout(function() {
                        oldPlace.append($('.player'));
                        stage1 = oldStage1;
                        skillIO = 1;
                        $('.game-control-content-skill').addClass('used');
                        player.removeClass('skill');
                    }, 1000)
                } else {
                    alert('未有上一步')
                };



                break;

            case 'arc':


                player.addClass('skill');
                setTimeout(function() {
                    $('.game-dice-content').addClass('arcSkill ');

                    player.removeClass('skill');
                    arcSkill = 1;
                    skillIO = 1;




                    $('.game-control-content-skill').addClass('used');


                }, 1000)

                break;
        }; //switch

    }; //start

    if (skillIO == 0) {
        start();
    } else {
        alert('技能已經使用過。')
    };

};




var cardName = '';
var cardNum = '';

function card(text, $self, $num) {
    $('.card-content').click(function() {
        $('.card-content').removeClass('now');
        $self.parent('.card-content').addClass('now');
        $('.end1').text(text);

        cardName = text;
        cardNum = $num;
    });
};


function cardPoint() {
    mycash = mycash * cardNum;
    $('.game-control-content-price span').text(mycash);
    $('.end2').text(cardNum);
    $('.end-final-text').find('span').text(mycash);



    $('.takeCard').hide();
    $('.end').fadeIn();



}; //cardPoint




function checkDivce() {
    var w = $(window).width();
    var h = $(window).height() / 2
    if (w <= 500) {
        $('html,body').stop(true, false).animate({ scrollTop: player.offset().top - h }, 600);
    };
};

function goTo(tar) {
    $('html,body').stop(true, false).animate({ scrollTop: $(tar).offset().top }, 600);
};

function overshow(tar, $self) {
    var $tar = $(tar);
    if ($tar.hasClass('open')) {
        $tar.removeClass('open');
        $self.text('展開全部');

    } else {
        $tar.addClass('open');
        $self.text('收合');

    }
};


function rotate(){
            var allH = $(window).height();
            var num;
        $(window).scroll(function(){
            num = $(window).scrollTop() / allH ;
            num = Math.floor( num * 100 * 2);
            //console.log( num )

            $('.rotate1').css({
                 'transform': 'rotate( ' + num  +'deg)',
            });
            $('.rotate2').css({
                 'transform': 'rotate( ' + (0 -num)  +'deg)',
            });
        });

};
rotate();


var indexRuleIO = 0;
function indexRule(){
        $('.index-ruleIO').click(function(){
            if(indexRuleIO == 0){
                $('.index-rule').fadeIn();
                indexRuleIO = 1;
                $('.index-ruleIO span').text('關閉規則');
                $('.index-ruleIO img').addClass('re');
            }else{ 
                $('.index-rule').fadeOut();
                indexRuleIO = 0;   
                $('.index-ruleIO span').text('遊戲規則'); 
                $('.index-ruleIO img').removeClass('re');
            };
        });
};
indexRule()