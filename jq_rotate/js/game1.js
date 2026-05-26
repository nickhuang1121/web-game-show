


window.onload = function () {
	rotateGame();


	function rotateGame() { ////rotateGame funtion Start
		var control;
		var biosOnOff = 0;

		$('.startRotate').click(function () {
			if (biosOnOff == 0) {
				startRandomRotate();
				$(this).fadeOut();
				biosOnOff = 1;
				setTimeout(biosOnOffOpen, 5000);
			}


		})

		function biosOnOffOpen() {
			biosOnOff = 0;
			$('.startRotate').fadeIn();

		}

		function startRandomRotate() {




			control = Math.floor((Math.random() * 360) + 1); //亂數才使用

			//control = Math.floor(control / 36);
			//control = 135; //一圈360度，看要停在哪裡<<<<由這邊控制轉到哪個角度
			console.log(control)


			$('#pointerBase').css('textIndent', 0);
			$('#pointerBase').css('-webkit-transform', 'rotate(0deg)');
			$('#pointerBase').css('transform', 'rotate(0deg)');
			setTimeout(showWindow, 5500)

			$('#pointerBase').animate(
				{ textIndent: 3600 + control}, //3600=轉十圈　;control=　停在哪個角度　;
				{
					step: function (now, fx) {
						$(this).css('-webkit-transform', 'rotate(' + now + 'deg)');
						$(this).css('transform', 'rotate(' + now + 'deg)');
					},
					duration: 5000
				},
				'linear'
			);

		};


		function showWindow() {
			$('.showWindow').fadeIn();
		};


		//function txtInputLink(numLink) {
		//$('#base .txt').eq(numLink).children('a').attr('href',webLinkList[0]);

		//};

	}; ////rotateGame funtion END


	

}

