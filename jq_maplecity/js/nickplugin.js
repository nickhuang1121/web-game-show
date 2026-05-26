var bbb = 0;
$.fn.sameheight = function() {

    
    var $tar = this;
    var $allNum = $tar.length;
    var $maxHeight = 0;
    var css;
    var head = document.getElementsByTagName('head')[0];
    var style = document.createElement('style');
    style.type = 'text/css';
    style.id = 'sameheightid';



    for (i = 0; i < $allNum; i++) {
        if ($tar[i].clientHeight > $maxHeight) {
            $maxHeight = $tar[i].clientHeight;
        };
    };

    css = '.sameheight {height:' + $maxHeight + 'px !important;}';

    if (style.styleSheet) {
        style.styleSheet.cssText = css;
    } else {
        style.appendChild(document.createTextNode(css));
    };


    head.appendChild(style);

    //if( document.getElementsByClassName('sameheight').length == 0 ){
      for (i = 0; i < $allNum; i++) {
        $tar[i].classList.add("sameheight");
      };
    //};

    bbb += 1;

    console.log( 'bbb:' + bbb)

    window.onresize = function(event) {

        if (document.getElementById('sameheightid')) {
            document.getElementById('sameheightid').remove();
        };
        bbb = 0;
        $tar.sameheight();
    };

};