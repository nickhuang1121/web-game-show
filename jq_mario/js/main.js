window.onload= function(){
	var moboPosition = new Array,
		itemImpactCheck	= new Array,	
		playTime = 0,
		gameLife = 3;
		jumpUpSpeed = 1000,
		jumpDownSpeed = 1200,
		moboOrgTop = $('.mobo').css('top'),
		moboJumoTop = '0%',
		backgroundOrgLeft = parseFloat($('.gameBackground').css('left').replace("px","")),
		backgroundFeaLeft = parseFloat($('.gameBackground').css('left').replace("px","")),
		backgroundOneMoveStep = 10 ,
		itemOrgLeft = parseFloat($('.item').css('left').replace("px","")),
		itemFeaLeft = parseFloat($('.item').css('left').replace("px","")),
		itemNum = 1;
		allItemNum = $('.item').length,
		finshDistance = '-3600';


	moboPosition[0] = parseFloat($('.mobo').css('top').replace("px","")); //英雄Y
	moboPosition[1] = parseFloat($('.mobo').css('left').replace("px","")); //英雄X
	moboPosition[2] = moboPosition[0] + $('.mobo').height(); //英雄Y+高
	moboPosition[3] = moboPosition[1] + $('.mobo').width(); //英雄X+寬	
	
	/*操作區域*/
	$('.jump').click(function(){				
			moboJump();
	})	
	$('.reStart').click(function(){				
			reGame();
	})	

	
	function startGame(){
		backgroundScroll();
	}	

	function finshGame(){
		$('.item').remove();
		clearInterval(backgroundSrollAnimation);
		$('.finshWindow').fadeIn(800);
		$('.finshWindow .imagesArea').html('<img src="images/finshGame.png" />')
	}

	function failGame(){
		$('.item').remove();
		clearInterval(backgroundSrollAnimation);
		$('.finshWindow').fadeIn(800);
		$('.finshWindow .imagesArea').html('<img src="images/failGame.png" />')
		$('.mobo').stop(true,false).animate({top:moboJumoTop},jumpUpSpeed).animate({top:'500px'},jumpDownSpeed);
	}

	function reGame(){
		window.location.reload();
	}




	function backgroundScroll(){
		
		backgroundFeaLeft = backgroundFeaLeft - backgroundOneMoveStep;
		$('.gameBackground').css('left',backgroundFeaLeft);

		itemFeaLeft = itemFeaLeft - backgroundOneMoveStep;
		$('.item').css('left',itemFeaLeft);

		checkHeroImpact();

		if(backgroundFeaLeft < finshDistance){		
			
			finshGame();
		}
		
			


	}

	function moboJump(){			
			if(playTime == 0){
				playTime = 1;
				$('.mobo').removeClass('moboWalk').addClass('moboJump');
				$('.mobo').stop(true,false).animate({top:moboJumoTop},jumpUpSpeed).animate({top:moboOrgTop},jumpDownSpeed);
				setTimeout(timeZero,jumpUpSpeed+jumpDownSpeed)

				function timeZero(){
					$('.mobo').removeClass('moboJump').addClass('moboWalk');
					playTime = 0;
				}
			}else{

			};

	}	

	function impacted(){
		$('.item').remove();
		creatItem();		
		impactedCreatAnimation();

		if(gameLife >= 1){
			gameLife = gameLife - 1;
			$('.scoreBoard').children('span').eq(0).remove();
		}else{
			failGame();
		}
	}

	function impactedCreatAnimation(){
		$('.gameArea').append('<div class="itemImpactedAnimationUse"></div>');
		$('.itemImpactedAnimationUse').css(
			{'left':itemImpactCheck[1],
			'top':itemImpactCheck[0]}
		);
		setTimeout(
			function(){
				$('.itemImpactedAnimationUse').remove()
			},1000
		)

	}



	function checkHeroImpact(){//　偵測碰撞程式			
			
			moboPosition[0] = parseFloat($('.mobo').css('top').replace("px","")); //英雄Y
			moboPosition[1] = parseFloat($('.mobo').css('left').replace("px","")); //英雄X
			moboPosition[2] = moboPosition[0] + $('.mobo').height(); //英雄Y+高
			moboPosition[3] = moboPosition[1] + $('.mobo').width(); //英雄X+寬	
			

			
			for (i=1 ; i<=allItemNum ; i++){

				itemImpactCheck[0] = parseFloat($('.item' + i).css('top').replace("px","")) ; //CUBE Y
				itemImpactCheck[1] = parseFloat($('.item' + i).css('left').replace("px","")) ; //CUBE X
				itemImpactCheck[2] = itemImpactCheck[0] + $('.item' + i).height() ; //CUBE Y+高
				itemImpactCheck[3] = itemImpactCheck[1] + $('.item' + i).width() ; //CUBE X+寬
				
				//alert(itemImpactCheck[1])

				console.log('mobo的LEFT' +  moboPosition[1] + 'item的LEFT'+itemImpactCheck[1])

				if(moboPosition[3] > itemImpactCheck[1] && moboPosition[1] < itemImpactCheck[3] && moboPosition[2] > itemImpactCheck[2]
				  ) {		
				  	impacted();	
					console.log('碰到')


				}else{
					console.log('沒碰到')
				};		
			}	
		

	if(itemImpactCheck[1] < -80){ // 物件超出螢幕
		$('.item').remove();
		creatItem();	

	}			
		
	}//　偵測碰撞程式 END


	function creatItem(){
			console.log(itemOrgLeft)
			itemFeaLeft = 400;
			$('.gameArea').append('<div class="item item1"></div>');

			
			console.log('已經產生')
		}
	var backgroundSrollAnimation = setInterval(startGame,80)


}



/*
	function moboWalkRight(){
	 	$('.mobo').removeClass('moboStand').addClass('moboWalk');
	 	moboWalkRightToGO();
	 	
	}
	function moboWalkRightToGO(){	 	
	 	var nowPosX = parseFloat($('.mobo').css('left').replace("px","")); //英雄Y	 	
	 	var	feaPosX = nowPosX + 1;	 		
	 	$('.mobo').css('left',feaPosX )
	 	timer = setTimeout(moboWalkRightToGO,100)
	}

*/
