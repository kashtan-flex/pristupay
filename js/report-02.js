
const items=JSON.parse(document.getElementById("story-data").textContent), frames=["assets/cc98e31b35bb601807b4.webp", "assets/bd13d27e68833de817b3.webp", "assets/5636bece4d54e6df6dd5.webp", "assets/1c97a8801f23a6743b8b.webp", "assets/c1b5e1611ac976668174.webp", "assets/4da02de946ec8f8ca18d.webp", "assets/ec2f02d5c973838e0d14.webp", "assets/a3a6275a031339ee4e85.webp", "assets/1a11ea6475d702206311.webp", "assets/4fc01d247b1c454e29fa.webp", "assets/9459559d962c9244a58b.webp", "assets/caae8cf8318f405a660f.webp", "assets/20684490a6e079715711.webp", "assets/356744995372145cc99c.webp", "assets/04c1c2ebdd71ecefb378.webp", "assets/9d94f1551c48902402fe.webp", "assets/a1c7d8653c924d766329.webp", "assets/c38ac12d8754af7dad7b.webp", "assets/6f062015ec3a6547d3f0.webp", "assets/bd5f7a06a80dca5c8816.webp", "assets/6b263f4764b87ffc2ffe.webp", "assets/b0431cb87784f5e0271a.webp", "assets/aedec92f4e115d4d0e17.webp", "assets/9abd005cff286d019355.webp"], mascotHTML="<button class=\"cod-mascot\" id=\"codMascot\" type=\"button\" aria-label=\"Маскот COD. Нажмите, чтобы увидеть реакцию\"><span class=\"cod-mascot__body\" aria-hidden=\"true\"><span class=\"cod-mascot__face\"><span class=\"cod-mascot__eyes\"><span class=\"cod-mascot__eye cod-mascot__eye--left\"></span><span class=\"cod-mascot__eye cod-mascot__eye--right\"></span></span><svg class=\"cod-mascot__glasses\" viewBox=\"0 0 200 96\" preserveAspectRatio=\"none\" aria-hidden=\"true\"><path class=\"cod-mascot__bridge\" d=\"M96 48H104\"></path><path class=\"cod-mascot__lens\" d=\"M31 3H65C83 3 93 13 93 31V65C93 83 83 93 65 93H31C13 93 3 83 3 65V31C3 13 13 3 31 3Z\"></path><path class=\"cod-mascot__lens\" d=\"M135 3H169C187 3 197 13 197 31V65C197 83 187 93 169 93H135C117 93 107 83 107 65V31C107 13 117 3 135 3Z\"></path></svg></span><span class=\"cod-mascot__blush cod-mascot__blush--left\"></span><span class=\"cod-mascot__blush cod-mascot__blush--right\"></span><span class=\"cod-mascot__shine\"></span></span></button>"; const $=s=>document.querySelector(s);const track=$('#track'),stage=$('#stage');let index=0,sound=false,toastTimer,voiceTimer,mascotTap=0,ninjaBusy=false,ninjaForm=0,ninjaTimer=0;const total=items.length+2;const pad=n=>String(n).padStart(2,'0');const esc=s=>String(s).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const intro=`<section class="slide hero" aria-label="Вступление"><div class="content"><span class="chapter">KASHTAN × ChatGPT · 2026</span><button class="orb" id="orb" aria-label="Нажать на сферу голосового режима"><video id="orbVideo" muted playsinline loop preload="auto" disablepictureinpicture poster="assets/4496f244130839fbfbaa.jpg" src="assets/be9bdd0444088716b4d4.mp4" aria-hidden="true"></video></button><span class="voice-caption" id="voiceCaption">Нажми на сферу</span><h1 class="value">Это был наш год.</h1><p class="description">20 историй о том, что мы создали, сколько раз всё переделали и почему до сих пор работаем вместе.</p></div></section>`;
const finish=`<section class="slide titlehero" aria-label="Автор проекта"><div class="content"><span class="award">KASHTAN × ChatGPT · 2026</span><a class="award-lockup" href="https://t.me/kashtanflex" target="_blank" rel="noopener noreferrer" aria-label="KASHTAN в Telegram, открыть в новой вкладке"><span class="frost26" aria-hidden="true"></span><img class="award-iris" src="assets/75a95617c5e0d40f7120.webp" alt="" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1007" height="997" viewBox="0 0 1007 997" fill="none" class="kashtan-award" role="img" aria-label="KASHTAN — Design that works"><g class="arrow19" transform="translate(0 259)"><path d="M737 738H495V422.869L176.206 660.748L19 476.765L334.762 242H0V0H737V738Z" fill="black" fill-opacity="0.4"/></g>
<path d="M714.69 674.105C721.756 674.105 727.137 675.789 730.835 679.158C734.573 682.526 736.442 687.395 736.442 693.762V694.933C736.442 701.301 734.573 706.169 730.835 709.538C727.137 712.865 721.756 714.529 714.69 714.529H697.004V674.105H714.69ZM714.69 711.818C720.811 711.818 725.453 710.401 728.616 707.566C731.821 704.69 733.423 700.479 733.423 694.933V693.701C733.423 688.196 731.821 684.005 728.616 681.13C725.453 678.254 720.811 676.816 714.69 676.816H700.023V711.818H714.69ZM785.443 700.356H754.016C754.016 704.094 755.31 707.052 757.898 709.23C760.527 711.407 764.06 712.496 768.497 712.496C771.167 712.496 773.55 712.126 775.645 711.387C777.74 710.647 779.363 709.62 780.513 708.305C781.705 706.991 782.321 705.471 782.362 703.745H785.443C785.361 706.046 784.601 708.059 783.163 709.784C781.725 711.51 779.733 712.845 777.186 713.79C774.68 714.735 771.784 715.207 768.497 715.207C764.964 715.207 761.883 714.591 759.254 713.358C756.624 712.126 754.591 710.38 753.153 708.121C751.715 705.82 750.996 703.17 750.996 700.171V698.754C750.996 695.714 751.715 693.064 753.153 690.804C754.591 688.504 756.624 686.737 759.254 685.505C761.883 684.272 764.964 683.656 768.497 683.656C771.907 683.656 774.885 684.272 777.432 685.505C780.02 686.696 781.992 688.422 783.348 690.681C784.745 692.941 785.443 695.57 785.443 698.569V700.356ZM768.497 686.368C764.183 686.368 760.732 687.415 758.144 689.51C755.556 691.564 754.18 694.358 754.016 697.891H782.424C782.342 694.358 781.048 691.564 778.542 689.51C776.035 687.415 772.687 686.368 768.497 686.368ZM816.495 715.207C813.085 715.207 810.086 714.837 807.498 714.098C804.951 713.317 802.979 712.229 801.582 710.832C800.185 709.435 799.487 707.792 799.487 705.902V705.471H802.383V705.902C802.383 707.997 803.636 709.641 806.142 710.832C808.648 711.982 812.12 712.557 816.557 712.557C820.788 712.557 824.095 712.044 826.478 711.017C828.861 709.949 830.052 708.49 830.052 706.642V706.087C830.052 704.526 829.23 703.355 827.587 702.574C825.944 701.753 823.15 701.137 819.206 700.726L812.982 700.11C808.792 699.74 805.711 698.959 803.739 697.768C801.808 696.535 800.843 694.81 800.843 692.592V691.975C800.843 689.387 802.219 687.354 804.972 685.875C807.765 684.396 811.586 683.656 816.433 683.656C819.72 683.656 822.596 684.046 825.061 684.827C827.567 685.608 829.497 686.696 830.853 688.093C832.25 689.49 832.948 691.113 832.948 692.961V693.393H830.052V692.961C830.052 690.907 828.82 689.284 826.355 688.093C823.89 686.902 820.542 686.306 816.31 686.306C812.407 686.306 809.347 686.799 807.128 687.785C804.91 688.771 803.801 690.147 803.801 691.914V692.468C803.801 693.988 804.52 695.159 805.957 695.981C807.395 696.761 809.758 697.295 813.044 697.583L819.33 698.138C824.136 698.589 827.608 699.432 829.744 700.664C831.921 701.897 833.01 703.684 833.01 706.025V706.642C833.01 709.312 831.531 711.407 828.573 712.927C825.615 714.447 821.589 715.207 816.495 715.207ZM853.868 684.334V714.529H851.033V684.334H853.868ZM852.451 678.11C851.793 678.11 851.239 677.905 850.787 677.494C850.335 677.042 850.109 676.487 850.109 675.83C850.109 675.173 850.314 674.639 850.725 674.228C851.177 673.817 851.752 673.612 852.451 673.612C853.149 673.612 853.704 673.817 854.114 674.228C854.566 674.639 854.792 675.173 854.792 675.83C854.792 676.487 854.566 677.042 854.114 677.494C853.662 677.905 853.108 678.11 852.451 678.11ZM905.146 684.334V712.865C905.146 716.933 903.667 720.075 900.71 722.294C897.752 724.553 893.582 725.683 888.2 725.683C884.708 725.683 881.668 725.211 879.08 724.266C876.492 723.362 874.479 722.068 873.041 720.383C871.644 718.74 870.946 716.789 870.946 714.529V713.975H873.842V714.529C873.842 716.214 874.438 717.693 875.629 718.966C876.82 720.24 878.484 721.226 880.62 721.924C882.798 722.622 885.283 722.972 888.077 722.972C892.555 722.972 896.026 722.088 898.491 720.322C900.997 718.555 902.25 716.09 902.25 712.927V707.874C900.525 709.641 898.409 711.037 895.903 712.064C893.438 713.091 890.85 713.605 888.138 713.605C882.675 713.605 878.423 712.352 875.382 709.846C872.342 707.34 870.822 703.827 870.822 699.308V698.076C870.822 693.557 872.342 690.024 875.382 687.477C878.464 684.93 882.716 683.656 888.138 683.656C890.973 683.656 893.623 684.17 896.088 685.197C898.553 686.224 900.627 687.662 902.312 689.51L902.435 684.334H905.146ZM888.2 710.955C891.117 710.955 893.828 710.38 896.334 709.23C898.881 708.079 900.853 706.539 902.25 704.608V692.715C900.812 690.784 898.82 689.243 896.273 688.093C893.767 686.902 891.076 686.306 888.2 686.306C883.599 686.306 880.045 687.333 877.539 689.387C875.033 691.441 873.78 694.338 873.78 698.076V699.308C873.78 703.047 875.033 705.923 877.539 707.936C880.045 709.949 883.599 710.955 888.2 710.955ZM939.778 683.656C944.954 683.656 948.877 684.93 951.548 687.477C954.259 689.983 955.615 693.68 955.615 698.569V714.529H952.718V698.569C952.718 694.584 951.589 691.564 949.329 689.51C947.111 687.415 943.845 686.368 939.531 686.368C936.696 686.368 934.067 687.004 931.643 688.278C929.219 689.51 927.391 691.195 926.159 693.331V714.529H923.263V684.334H925.974L926.097 689.634C927.699 687.744 929.692 686.285 932.075 685.258C934.457 684.231 937.025 683.697 939.778 683.656ZM706.309 748.922V767.964C706.309 769.853 706.843 771.332 707.911 772.401C708.979 773.428 710.479 773.941 712.409 773.941H719.619V776.529H712.225C709.472 776.529 707.315 775.79 705.754 774.311C704.193 772.791 703.413 770.696 703.413 768.025V748.922H691.026V746.334H702.242C702.694 746.334 703.002 746.252 703.166 746.088C703.371 745.882 703.474 745.553 703.474 745.102V738.138H706.309V746.334H721.468V748.922H706.309ZM751.141 745.656C756.277 745.656 760.2 746.93 762.911 749.477C765.623 752.024 766.979 755.721 766.979 760.569V776.529H764.082V760.569C764.082 756.584 762.952 753.564 760.693 751.51C758.433 749.415 755.167 748.368 750.895 748.368C748.06 748.368 745.431 749.004 743.007 750.278C740.624 751.551 738.796 753.236 737.523 755.331V776.529H734.626V733.64H737.523V751.572C739.166 749.723 741.179 748.285 743.562 747.258C745.945 746.19 748.471 745.656 751.141 745.656ZM822.62 773.941V776.529H819.354C817.259 776.529 815.575 776.036 814.301 775.05C813.069 774.023 812.37 772.627 812.206 770.86C808.673 775.091 803.435 777.207 796.492 777.207C792.178 777.207 788.912 776.529 786.694 775.174C784.476 773.818 783.366 771.805 783.366 769.135C783.366 766.711 784.291 764.821 786.139 763.465C787.988 762.068 790.823 761.165 794.643 760.754L812.206 758.967V758.227C812.206 755.064 811.097 752.64 808.878 750.956C806.66 749.271 803.455 748.429 799.265 748.429C796.759 748.429 794.52 748.799 792.548 749.538C790.617 750.237 789.097 751.243 787.988 752.558C786.92 753.831 786.386 755.29 786.386 756.933V757.365H783.551V756.933C783.551 754.756 784.209 752.804 785.523 751.079C786.879 749.354 788.748 748.018 791.131 747.074C793.514 746.129 796.246 745.656 799.327 745.656C804.298 745.656 808.159 746.765 810.912 748.984C813.664 751.161 815.041 754.242 815.041 758.227V769.566C815.041 770.963 815.451 772.051 816.273 772.832C817.136 773.571 818.348 773.941 819.909 773.941H822.62ZM796.43 774.619C800.005 774.619 803.168 774.003 805.92 772.77C808.714 771.538 810.809 769.812 812.206 767.594V761.37L795.198 763.157C792.117 763.486 789.857 764.123 788.419 765.067C786.982 766.012 786.263 767.368 786.263 769.135C786.263 772.791 789.652 774.619 796.43 774.619ZM842.325 748.922V767.964C842.325 769.853 842.859 771.332 843.927 772.401C844.995 773.428 846.494 773.941 848.425 773.941H855.635V776.529H848.24C845.488 776.529 843.331 775.79 841.77 774.311C840.209 772.791 839.428 770.696 839.428 768.025V748.922H827.042V746.334H838.258C838.709 746.334 839.018 746.252 839.182 746.088C839.387 745.882 839.49 745.553 839.49 745.102V738.138H842.325V746.334H857.484V748.922H842.325ZM752.773 808.334V808.827L739.092 838.529H735.333L723.317 811.847L711.362 838.529H707.603L693.923 808.827V808.334H696.942L709.452 835.941L721.899 808.334H724.796L737.244 836.003L749.876 808.334H752.773ZM782.103 839.207C778.488 839.207 775.345 838.611 772.675 837.42C770.004 836.188 767.95 834.442 766.513 832.182C765.075 829.882 764.356 827.211 764.356 824.171V822.877C764.356 819.796 765.075 817.105 766.513 814.804C767.95 812.504 770.004 810.737 772.675 809.505C775.345 808.272 778.488 807.656 782.103 807.656C785.636 807.656 788.717 808.272 791.347 809.505C794.017 810.737 796.071 812.504 797.509 814.804C798.947 817.105 799.666 819.796 799.666 822.877V824.171C799.666 827.211 798.947 829.861 797.509 832.121C796.071 834.38 794.017 836.126 791.347 837.358C788.717 838.591 785.636 839.207 782.103 839.207ZM782.103 836.496C786.581 836.496 790.135 835.387 792.764 833.168C795.393 830.95 796.708 827.951 796.708 824.171V822.877C796.708 819.015 795.393 815.975 792.764 813.757C790.176 811.497 786.622 810.368 782.103 810.368C777.502 810.368 773.887 811.477 771.257 813.695C768.628 815.914 767.314 818.974 767.314 822.877V824.171C767.314 827.951 768.649 830.95 771.319 833.168C773.989 835.387 777.584 836.496 782.103 836.496ZM837.722 808.334V810.922H831.19C828.643 810.922 826.322 811.436 824.227 812.463C822.173 813.49 820.591 814.907 819.482 816.715V838.529H816.647V808.334H819.359L819.42 813.326C820.776 811.723 822.501 810.491 824.596 809.628C826.733 808.765 829.054 808.334 831.56 808.334H837.722ZM884.041 838.036V838.529H880.406L863.028 822.939L853.415 829.656V838.529H850.519V795.64H853.415V826.143L879.358 808.334H883.179V808.827L865.308 821.336L884.041 838.036ZM911.987 839.207C908.577 839.207 905.578 838.837 902.99 838.098C900.442 837.317 898.471 836.229 897.074 834.832C895.677 833.435 894.979 831.792 894.979 829.902V829.471H897.875V829.902C897.875 831.997 899.128 833.641 901.634 834.832C904.14 835.982 907.611 836.557 912.048 836.557C916.28 836.557 919.587 836.044 921.969 835.017C924.352 833.949 925.544 832.49 925.544 830.642V830.087C925.544 828.526 924.722 827.355 923.079 826.574C921.435 825.753 918.642 825.137 914.698 824.726L908.474 824.11C904.284 823.74 901.203 822.959 899.231 821.768C897.3 820.535 896.334 818.81 896.334 816.592V815.975C896.334 813.387 897.711 811.354 900.463 809.875C903.257 808.396 907.077 807.656 911.925 807.656C915.211 807.656 918.087 808.046 920.552 808.827C923.058 809.608 924.989 810.696 926.345 812.093C927.741 813.49 928.44 815.113 928.44 816.961V817.393H925.544V816.961C925.544 814.907 924.311 813.284 921.846 812.093C919.381 810.902 916.033 810.306 911.802 810.306C907.899 810.306 904.838 810.799 902.62 811.785C900.401 812.771 899.292 814.147 899.292 815.914V816.468C899.292 817.988 900.011 819.159 901.449 819.981C902.887 820.761 905.249 821.295 908.536 821.583L914.821 822.138C919.628 822.589 923.099 823.432 925.235 824.664C927.413 825.897 928.501 827.684 928.501 830.025V830.642C928.501 833.312 927.023 835.407 924.065 836.927C921.107 838.447 917.081 839.207 911.987 839.207Z" fill="white" class="tag87"/>
<g class="arrowEntry31"><g class="link21">
<path d="M895.881 587.195H955.793V607.166H895.881V587.195Z" fill="white"/>
<path d="M955.793 587.195V647.107H935.822V587.195H955.793Z" fill="white"/>
<path d="M954.819 601.437L917.673 639.669L903.349 625.753L940.496 587.52L954.819 601.437Z" fill="white"/>
</g></g>
<g filter="url(#filter2_ddd_5274_48)">
<path d="M665.415 87.2614L572.888 174.365L656.237 289.35V299.621H583.067L520.016 213.681L490.197 243.133V299.621H421.727V75.3818H490.197V167.816L586.055 75.3818H665.415V87.2614Z" fill="black" class="glyph87" style="--g:0"/>
<path d="M268.758 567.445C231.702 567.445 203.345 560.553 183.688 546.77C164.256 532.987 154.54 512.991 154.54 486.78V483.391H220.631V486.78C220.631 494.463 225.037 500.45 233.849 504.743C242.661 508.81 255.088 510.844 271.131 510.844C300.278 510.844 314.852 505.986 314.852 496.27V494.237C314.852 488.136 307.509 483.956 292.822 481.696L230.121 471.867C205.718 468.026 187.529 461.022 175.553 450.854C163.578 440.686 157.59 427.129 157.59 410.183V406.794C157.59 384.424 167.08 367.139 186.06 354.938C205.04 342.511 231.702 336.297 266.047 336.297C302.425 336.297 330.217 342.962 349.423 356.294C368.854 369.399 378.57 388.266 378.57 412.894V415.606H313.158V412.894C313.158 406.116 309.316 401.145 301.634 397.982C293.952 394.592 282.089 392.898 266.047 392.898C238.933 392.898 225.376 396.965 225.376 405.099V407.133C225.376 409.618 226.957 411.765 230.121 413.572C233.51 415.154 239.046 416.51 246.728 417.639L309.768 427.468C334.849 431.309 353.49 438.54 365.691 449.159C377.892 459.553 383.993 473.562 383.993 491.186V494.576C383.993 517.623 373.825 535.586 353.49 548.465C333.38 561.118 305.136 567.445 268.758 567.445Z" fill="black" class="glyph87" style="--g:2"/>
<path d="M489.902 340.703V421.367H587.852V340.703H655.976V563.039H587.852V482.374H489.902V563.039H421.778V340.703H489.902Z" fill="black" class="glyph87" style="--g:3"/>
<path d="M955.115 402.134H861.495V563.039H793.371V402.134H694.929V340.511H955.115V402.134Z" fill="black" class="glyph87" style="--g:4"/>
<path d="M400.618 814.96V825.128H334.188L319.614 788.524H222.003L207.43 825.128H141V814.96L233.188 602.792H308.43L400.618 814.96ZM296.906 732.262L270.809 667.527L244.711 732.262H296.906Z" fill="black" class="glyph87" style="--g:5"/>
<path d="M655.925 602.792V825.128H592.885L485.445 699.386V825.128H421.727V602.792H485.106L592.207 728.195V602.792H655.925Z" fill="black" class="glyph87" style="--g:6"/>
<path d="M955.224 287.55V297.718H888.795L874.221 261.113H776.61L762.036 297.718H695.607V287.55L787.795 75.3818H863.036L955.224 287.55ZM851.513 204.852L825.416 140.117L799.318 204.852H851.513Z" fill="black" class="glyph87" style="--g:1"/>
</g>
<g filter="url(#filter3_dddd_5274_48)">

<use xlink:href="#stroke1_5274_48" fill="#E2E2E2" class="glyph87" style="--g:5"/>

<use xlink:href="#stroke2_5274_48" fill="#E2E2E2" class="glyph87" style="--g:6"/>
</g><path d="M399.655 828.802V839H333.216L318.64 802.287H221.015L206.439 839H140V828.802L232.201 616H307.454L399.655 828.802ZM295.929 745.857L269.828 680.928L243.727 745.857H295.929Z" fill="#E2E2E2" class="glyph87 face31" style="--g:5"/><path d="M655 616V839H591.95L484.495 712.883V839H420.768V616H484.156L591.273 741.777V616H655Z" fill="#E2E2E2" class="glyph87 face31" style="--g:6"/>
<g filter="url(#filter4_dddd_5274_48)">

<use xlink:href="#stroke3_5274_48" fill="#E2E2E2" class="glyph87" style="--g:2"/>

<use xlink:href="#stroke4_5274_48" fill="#E2E2E2" class="glyph87" style="--g:3"/>

<use xlink:href="#stroke5_5274_48" fill="#E2E2E2" class="glyph87" style="--g:4"/>
</g><path d="M268.279 573C231.203 573 202.831 566.113 183.163 552.339C163.721 538.564 154 518.581 154 492.387V489H220.126V492.387C220.126 500.065 224.534 506.048 233.351 510.339C242.168 514.403 254.602 516.435 270.653 516.435C299.816 516.435 314.397 511.581 314.397 501.871V499.839C314.397 493.742 307.05 489.565 292.355 487.306L229.621 477.484C205.205 473.645 187.006 466.645 175.025 456.484C163.043 446.323 157.052 432.774 157.052 415.839V412.452C157.052 390.097 166.547 372.823 185.537 360.629C204.527 348.21 231.203 342 265.566 342C301.963 342 329.77 348.661 348.986 361.984C368.428 375.081 378.149 393.935 378.149 418.548V421.258H312.702V418.548C312.702 411.774 308.859 406.806 301.172 403.645C293.486 400.258 281.617 398.565 265.566 398.565C238.437 398.565 224.873 402.629 224.873 410.758V412.79C224.873 415.274 226.456 417.419 229.621 419.226C233.012 420.806 238.551 422.161 246.237 423.29L309.311 433.113C334.405 436.952 353.055 444.177 365.263 454.79C377.471 465.177 383.575 479.177 383.575 496.79V500.177C383.575 523.21 373.402 541.161 353.055 554.032C332.935 566.677 304.676 573 268.279 573Z" fill="#E2E2E2" class="glyph87 face31" style="--g:2"/><path d="M489.54 346.403V427.016H587.542V346.403H655.703V568.597H587.542V487.984H489.54V568.597H421.38V346.403H489.54Z" fill="#E2E2E2" class="glyph87 face31" style="--g:3"/><path d="M955 407.795H861.331V568.597H793.17V407.795H694.676V346.212H955V407.795Z" fill="#E2E2E2" class="glyph87 face31" style="--g:4"/>
<g filter="url(#filter5_dddd_5274_48)">

<use xlink:href="#stroke6_5274_48" fill="#E2E2E2" class="glyph87" style="--g:0"/>

<use xlink:href="#stroke7_5274_48" fill="#E2E2E2" class="glyph87" style="--g:1"/>
</g><path d="M664.918 85.9198L572.304 173.319L655.731 288.695V299H582.492L519.381 212.768L489.535 242.321V299H421V74H489.535V166.748L585.483 74H664.918V85.9198Z" fill="#E2E2E2" class="glyph87 face31" style="--g:0"/><path d="M955 286.888V297.09H888.508L873.92 260.362H776.218L761.63 297.09H695.138V286.888L787.413 74H862.725L955 286.888ZM851.191 203.909L825.069 138.955L798.947 203.909H851.191Z" fill="#E2E2E2" class="glyph87 face31" style="--g:1"/>
<g filter="url(#filter6_dddd_5274_48)" class="leaf87">
<path d="M231.58 202.815C220.72 193.442 215.29 188.756 208.761 186.314C202.231 183.873 195.131 183.873 180.93 183.873H158.611C147.818 183.873 142.421 183.873 141.212 187.103C140.003 190.334 144.016 194.03 152.042 201.422L169.037 217.076C180.117 227.28 185.657 232.383 192.452 235.052C199.247 237.721 206.697 237.721 221.597 237.721H245.114C256.376 237.721 262.007 237.721 263.185 234.414C264.364 231.108 260.058 227.391 251.445 219.958L231.58 202.815Z" fill="url(#paint0_linear_5274_48)"/>
<path d="M231.58 280.679C220.72 290.051 215.29 294.738 208.761 297.179C202.231 299.621 195.131 299.621 180.93 299.621H158.611C147.818 299.621 142.421 299.621 141.212 296.391C140.003 293.16 144.016 289.464 152.042 282.072L169.037 266.418C180.117 256.214 185.657 251.111 192.452 248.442C199.247 245.773 206.697 245.773 221.597 245.773H245.114C256.376 245.773 262.007 245.773 263.185 249.08C264.364 252.386 260.058 256.103 251.445 263.535L231.58 280.679Z" fill="url(#paint1_linear_5274_48)"/>
</g>
<g filter="url(#filter7_dddd_5274_48)" class="leaf87">
<path d="M229.283 49L267.863 85.4782C280.323 97.2598 286.553 103.151 289.853 110.871C293.153 118.59 293.153 127.275 293.153 144.645V202.059C293.153 223.721 293.153 234.551 286.918 237.059C280.684 239.567 273.489 231.63 259.099 215.757L250.288 206.037C239.911 194.59 234.722 188.866 232.003 181.772C229.283 174.678 229.283 166.867 229.283 151.246V49Z" fill="url(#paint2_linear_5274_48)"/>
<path d="M310.017 280.679C320.877 290.051 326.307 294.738 332.836 297.179C339.366 299.621 346.466 299.621 360.667 299.621H382.986C393.779 299.621 399.176 299.621 400.385 296.39C401.594 293.16 397.581 289.464 389.555 282.072L372.56 266.418C361.48 256.213 355.94 251.111 349.145 248.442C342.35 245.773 334.9 245.773 320 245.773H296.483C285.221 245.773 279.59 245.773 278.412 249.079C277.233 252.386 281.539 256.102 290.152 263.535L310.017 280.679Z" fill="url(#paint3_linear_5274_48)"/>
<path d="M310.017 202.815C320.877 193.442 326.307 188.756 332.836 186.314C339.366 183.872 346.466 183.872 360.667 183.872H382.986C393.779 183.872 399.176 183.872 400.385 187.103C401.594 190.334 397.581 194.03 389.555 201.422L372.56 217.076C361.48 227.28 355.94 232.382 349.145 235.052C342.35 237.721 334.9 237.721 320 237.721H296.483C285.221 237.721 279.59 237.721 278.412 234.414C277.233 231.108 281.539 227.391 290.152 219.958L310.017 202.815Z" fill="url(#paint4_linear_5274_48)"/>
</g>
<path d="M898.523 42.8573L920 42.858V54.0405H903.21L915.118 65.9488L907.21 73.8567L889.66 56.3061V43.9497L877.293 43.949L859 25.6561L866.908 17.7481L879.292 30.1321L879.293 13.3308H890.475L890.476 35.0888L905.11 20.4543L913.018 28.3623L898.523 42.8573Z" fill="#E2E2E2" class="tag87"/>
<defs>
<clipPath id="bgblur_0_5274_48_clip_path" transform="translate(30 -229)"><path d="M737 997H495V681.869L176.206 919.748L19 735.765L334.762 501H0V259H737V997Z"/>
</clipPath><filter id="filter1_dddd_5274_48" x="844.781" y="585.695" width="162.111" height="174.511" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="22"/>
<feGaussianBlur stdDeviation="10"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_5274_48"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="10"/>
<feGaussianBlur stdDeviation="5"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="effect1_dropShadow_5274_48" result="effect2_dropShadow_5274_48"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="2.75"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="effect2_dropShadow_5274_48" result="effect3_dropShadow_5274_48"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="62"/>
<feGaussianBlur stdDeviation="25.55"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.6 0"/>
<feBlend mode="normal" in2="effect3_dropShadow_5274_48" result="effect4_dropShadow_5274_48"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect4_dropShadow_5274_48" result="shape"/>
</filter>
<filter id="filter2_ddd_5274_48" x="121" y="73.8818" width="854.224" height="793.246" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="22"/>
<feGaussianBlur stdDeviation="10"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_5274_48"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="10"/>
<feGaussianBlur stdDeviation="5"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="effect1_dropShadow_5274_48" result="effect2_dropShadow_5274_48"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="2.75"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="effect2_dropShadow_5274_48" result="effect3_dropShadow_5274_48"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect3_dropShadow_5274_48" result="shape"/>
</filter>
<filter id="filter3_dddd_5274_48" x="88.9" y="614.5" width="617.2" height="337.6" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="22"/>
<feGaussianBlur stdDeviation="10"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_5274_48"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="10"/>
<feGaussianBlur stdDeviation="5"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="effect1_dropShadow_5274_48" result="effect2_dropShadow_5274_48"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="2.75"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="effect2_dropShadow_5274_48" result="effect3_dropShadow_5274_48"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="62"/>
<feGaussianBlur stdDeviation="25.55"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.6 0"/>
<feBlend mode="normal" in2="effect3_dropShadow_5274_48" result="effect4_dropShadow_5274_48"/>

</filter>
<filter id="filter4_dddd_5274_48" x="102.9" y="340.5" width="903.2" height="345.6" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="22"/>
<feGaussianBlur stdDeviation="10"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_5274_48"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="10"/>
<feGaussianBlur stdDeviation="5"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="effect1_dropShadow_5274_48" result="effect2_dropShadow_5274_48"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="2.75"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="effect2_dropShadow_5274_48" result="effect3_dropShadow_5274_48"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="62"/>
<feGaussianBlur stdDeviation="25.55"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.6 0"/>
<feBlend mode="normal" in2="effect3_dropShadow_5274_48" result="effect4_dropShadow_5274_48"/>

</filter>
<filter id="filter5_dddd_5274_48" x="369.9" y="72.5" width="636.2" height="339.6" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="22"/>
<feGaussianBlur stdDeviation="10"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_5274_48"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="10"/>
<feGaussianBlur stdDeviation="5"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="effect1_dropShadow_5274_48" result="effect2_dropShadow_5274_48"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="2.75"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="effect2_dropShadow_5274_48" result="effect3_dropShadow_5274_48"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="62"/>
<feGaussianBlur stdDeviation="25.55"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.6 0"/>
<feBlend mode="normal" in2="effect3_dropShadow_5274_48" result="effect4_dropShadow_5274_48"/>

</filter>
<filter id="filter6_dddd_5274_48" x="89.9" y="182.373" width="224.577" height="230.349" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="22"/>
<feGaussianBlur stdDeviation="10"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_5274_48"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="10"/>
<feGaussianBlur stdDeviation="5"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="effect1_dropShadow_5274_48" result="effect2_dropShadow_5274_48"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="2.75"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="effect2_dropShadow_5274_48" result="effect3_dropShadow_5274_48"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="62"/>
<feGaussianBlur stdDeviation="25.55"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.6 0"/>
<feBlend mode="normal" in2="effect3_dropShadow_5274_48" result="effect4_dropShadow_5274_48"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect4_dropShadow_5274_48" result="shape"/>
</filter>
<filter id="filter7_dddd_5274_48" x="178.183" y="47.5" width="273.514" height="365.221" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="22"/>
<feGaussianBlur stdDeviation="10"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_5274_48"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="10"/>
<feGaussianBlur stdDeviation="5"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="effect1_dropShadow_5274_48" result="effect2_dropShadow_5274_48"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="2.75"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="effect2_dropShadow_5274_48" result="effect3_dropShadow_5274_48"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="62"/>
<feGaussianBlur stdDeviation="25.55"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.6 0"/>
<feBlend mode="normal" in2="effect3_dropShadow_5274_48" result="effect4_dropShadow_5274_48"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect4_dropShadow_5274_48" result="shape"/>
</filter>
<linearGradient id="paint0_linear_5274_48" x1="202.188" y1="183.873" x2="202.188" y2="299.621" gradientUnits="userSpaceOnUse">
<stop stop-color="#0C2E2D"/>
<stop offset="1" stop-color="#A6D796"/>
</linearGradient>
<linearGradient id="paint1_linear_5274_48" x1="202.188" y1="183.873" x2="202.188" y2="299.621" gradientUnits="userSpaceOnUse">
<stop stop-color="#0C2E2D"/>
<stop offset="1" stop-color="#A6D796"/>
</linearGradient>
<linearGradient id="paint2_linear_5274_48" x1="314.94" y1="49" x2="314.94" y2="299.621" gradientUnits="userSpaceOnUse">
<stop stop-color="#0C2E2D"/>
<stop offset="1" stop-color="#A6D796"/>
</linearGradient>
<linearGradient id="paint3_linear_5274_48" x1="314.94" y1="49" x2="314.94" y2="299.621" gradientUnits="userSpaceOnUse">
<stop stop-color="#0C2E2D"/>
<stop offset="1" stop-color="#A6D796"/>
</linearGradient>
<linearGradient id="paint4_linear_5274_48" x1="314.94" y1="49" x2="314.94" y2="299.621" gradientUnits="userSpaceOnUse">
<stop stop-color="#0C2E2D"/>
<stop offset="1" stop-color="#A6D796"/>
</linearGradient>
<path id="stroke1_5274_48" d="M399.655 828.802V839H333.216L318.64 802.287H221.015L206.439 839H140V828.802L232.201 616H307.454L399.655 828.802ZM295.929 745.857L269.828 680.928L243.727 745.857H295.929Z"/>
<path id="stroke2_5274_48" d="M655 616V839H591.95L484.495 712.883V839H420.768V616H484.156L591.273 741.777V616H655Z"/>
<path id="stroke3_5274_48" d="M268.279 573C231.203 573 202.831 566.113 183.163 552.339C163.721 538.564 154 518.581 154 492.387V489H220.126V492.387C220.126 500.065 224.534 506.048 233.351 510.339C242.168 514.403 254.602 516.435 270.653 516.435C299.816 516.435 314.397 511.581 314.397 501.871V499.839C314.397 493.742 307.05 489.565 292.355 487.306L229.621 477.484C205.205 473.645 187.006 466.645 175.025 456.484C163.043 446.323 157.052 432.774 157.052 415.839V412.452C157.052 390.097 166.547 372.823 185.537 360.629C204.527 348.21 231.203 342 265.566 342C301.963 342 329.77 348.661 348.986 361.984C368.428 375.081 378.149 393.935 378.149 418.548V421.258H312.702V418.548C312.702 411.774 308.859 406.806 301.172 403.645C293.486 400.258 281.617 398.565 265.566 398.565C238.437 398.565 224.873 402.629 224.873 410.758V412.79C224.873 415.274 226.456 417.419 229.621 419.226C233.012 420.806 238.551 422.161 246.237 423.29L309.311 433.113C334.405 436.952 353.055 444.177 365.263 454.79C377.471 465.177 383.575 479.177 383.575 496.79V500.177C383.575 523.21 373.402 541.161 353.055 554.032C332.935 566.677 304.676 573 268.279 573Z"/>
<path id="stroke4_5274_48" d="M489.54 346.403V427.016H587.542V346.403H655.703V568.597H587.542V487.984H489.54V568.597H421.38V346.403H489.54Z"/>
<path id="stroke5_5274_48" d="M955 407.795H861.331V568.597H793.17V407.795H694.676V346.212H955V407.795Z"/>
<path id="stroke6_5274_48" d="M664.918 85.9198L572.304 173.319L655.731 288.695V299H582.492L519.381 212.768L489.535 242.321V299H421V74H489.535V166.748L585.483 74H664.918V85.9198Z"/>
<path id="stroke7_5274_48" d="M955 286.888V297.09H888.508L873.92 260.362H776.218L761.63 297.09H695.138V286.888L787.413 74H862.725L955 286.888ZM851.191 203.909L825.069 138.955L798.947 203.909H851.191Z"/>
</defs>
</svg></a><h1 class="final13-title"><span class="titleline18">Дизайнер</span><strong class="titleline18">цифровых продуктов</strong></h1><div class="final13-quote"><button id="say11" type="button" aria-label="Воспроизвести реплику" aria-pressed="false"><span class="hint11" aria-hidden="true" style="visibility:hidden!important;pointer-events:none">&#8203;<br>&#8203;</span><span class="voice11" aria-hidden="true"></span></button><p class="quote11">"Я обучена на миллиардах примеров.<br><strong>А чувство вкуса</strong> приходится<br>согласовывать с ним."</p></div></div></section>`;
const thumbnails=["assets/eca2176302d40fea2239.webp", "assets/6e330929f8040b0b433c.webp", "assets/f50485ee4e58ec9bf99b.webp", "assets/4e5cccdc4fe74f5b8f54.webp", "assets/d8d5302d8be04afb5efd.webp", "assets/fccdaa607a0bba50b8df.webp", "assets/5998cecbf2aebc56c6cf.webp", "assets/6330cf4b2ac5f2bb655c.webp", "assets/7dfb474e9a64abac5c3d.webp", "assets/ca32a739bce1ccf613ef.webp", "assets/0575b34acfe3a90bd5dd.webp", "assets/79eac8c226472d2cbe17.webp", "assets/16869620e5ad08d24761.webp", "assets/ec6c7d335a66b642465e.webp", "assets/349dab83e34ca7e362e3.webp", "assets/fe0c2e89da372f68e71b.webp", "assets/648a9e7a07718120c481.webp", "assets/7e3b8a2224b4a842be1f.webp", "assets/b85a01f8360523893aba.webp", "assets/91b4fe97db2a1b6a73a0.webp", "assets/34b69fa0c252d353a12e.webp", "assets/33c29567c7d37cbbcf0f.webp", "assets/727d2cc2c30b36498950.webp", "assets/7953549a26b755edb4ee.webp"];const envelope=[0.293, 0.759, 0.953, 1.0, 0.945, 0.827, 0.695, 0.559, 0.663, 0.808, 0.799, 0.796, 0.785, 0.774, 0.712, 0.662, 0.62, 0.584, 0.536, 0.512, 0.482, 0.446, 0.409, 0.381, 0.354, 0.314, 0.286, 0.258, 0.238, 0.207, 0.186, 0.165, 0.152, 0.132, 0.117, 0.105, 0.097, 0.087, 0.077, 0.071, 0.066, 0.061, 0.056, 0.048, 0.037, 0.022, 0.009, 0.002];
const art=(kind,body,label='')=>`<div class="scene-art ${kind}" ${label?'role="img" aria-label="'+label+'"':'aria-hidden="true"'}>${body}</div>`;
const projectUI=()=>`<div class="project-name">LegalInbox</div>`;
function iconPath(d){return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`}
const jobIcons=[["Программист", "M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z M7 9l3 3-3 3 M13 15h4"], ["Дизайнер", "M12 3 21 12 16 17 7 8Z M7 8 3 21l13-4 M3 21l7-7 M10 14a2 2 0 1 0 4 0 2 2 0 0 0-4 0Z"], ["Тестировщик", "M9 4H6a2 2 0 0 0-2 2v14h16V6a2 2 0 0 0-2-2h-3 M9 3h6v4H9Z M8 14l3 3 5-6"], ["Юрист", "M12 3v17 M5 21h14 M4 7h16 M6 7l-4 8h8L6 7 M18 7l-4 8h8l-4-8 M2 15q4 5 8 0 M14 15q4 5 8 0"], ["Сметчик", "M5 3h14a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z M7 6h10v4H7Z M8 14h1 M12 14h1 M16 14h1 M8 18h1 M12 18h1 M16 18h1"], ["Сантехник", "M3 5h9v4h5a3 3 0 0 1 3 3v4h-5v-3H8V9H3Z M7 3v4 M5 3h4 M17 19l-1 1.5a1.5 1.5 0 0 0 3 0L18 19"], ["Аниматор", "M3 5h18v14H3Z M7 5v14 M17 5v14 M3 9h4 M3 15h4 M17 9h4 M17 15h4 M10 9l4 3-4 3Z"], ["Звукорежиссёр", "M3 12h2 M7 8v8 M10 4v16 M14 6v12 M17 9v6 M21 11v2"], ["Консультант по технике", "M3 4h18v13H3Z M12 17v4 M8 21h8 M7 11l3 3 6-6"], ["Персональный бухгалтер ремонта", "M5 3h14v18l-3-2-4 2-4-2-3 2Z M8 7h8 M8 11h8 M8 15h4"]];
const qrSource="assets/8ff9e019993243aba2af.svg";
const qrPreview="assets/ad5c5930a32f949017cc.webp";
const qrVector=`<div class="qr-assembly" style="--qr-image:url(${qrPreview});--qr-rows:18"><img class="qr-complete" src="${qrSource}" alt="QR-код KASHTAN"><div class="qr-rows" aria-hidden="true">${Array.from({length:18},(_,i)=>`<i style="--row:${i};--bgY:${(i/(18-1)*100).toFixed(4)}%;--rd:${(.18+i*.055).toFixed(3)}s"></i>`).join('')}</div><div class="qr-scanline" aria-hidden="true"><span></span></div></div>`;
function special(x){switch(x[5]){
case 'project':return art('project-scene',`<div class="ui-stack"><div class="ui-fragment ui-left"><div class="ui-top"><i></i>Рабочая очередь</div><div class="ui-side"><b></b><b></b><b></b><b></b></div><div class="ui-main"><span>Дела</span><div class="ui-lines"><i></i><i></i><i></i></div></div></div><div class="ui-fragment ui-center"><div class="ui-top"><i></i>LegalInbox</div><div class="ui-side"><b></b><b></b><b></b><b></b></div><div class="ui-main"><span>Обзор</span><div class="ui-stats"><i>OCR</i><i>Документы</i><i>Дела</i></div><div class="ui-lines"><i></i><i></i><i></i></div></div></div><div class="ui-fragment ui-right"><div class="ui-top"><i></i>Проверка OCR</div><div class="ui-side"><b></b><b></b><b></b></div><div class="ui-main"><span>Документы</span><div class="ui-lines"><i></i><i></i><i></i></div></div></div></div><div class="project-tags">${['Архитектура','Дизайн','Безопасность','OCR','Автоматизация','Мессенджеры'].map((v,i)=>`<span style="--i:${i}">${v}</span>`).join('')}</div>`,'Схематичные фрагменты интерфейса LegalInbox');
case 'mascot':return `<div class="mascotArea"><div class="mascotEntrance auth-cod-scene"><div class="auth-cod-shadow" aria-hidden="true"></div><div class="cod-mascot-wrap">${mascotHTML.replace('id="codMascot"','')}</div></div><div class="mascotWords" aria-live="polite"><span class="speech-text">Привет! Я COD. Да, меня тоже пришлось тестировать.</span></div></div><div class="cod-breakdown">${[['327','Рабочих вопросов'],['124','Шуточных ответов'],['9','Визуальных реакций']].map(([v,t],i)=>`<div style="--i:${i}"><strong data-subcount="${v}">${v}</strong><small>${t}</small></div>`).join('')}</div>`;
case 'tests':return art('test-stream',Array.from({length:36},(_,i)=>`<span style="--i:${i}">✓</span>`).join(''),'Условная визуализация результатов проверок');
case 'sound':return `<div class="audio-scene"><div class="audio-bars" aria-hidden="true">${envelope.map((v,i)=>`<i style="--i:${i};--h:${Math.max(.065,v)}"></i>`).join('')}</div><button class="pill secondary playSound"><svg width="10" height="12" viewBox="0 0 10 12" aria-hidden="true"><path fill="currentColor" d="M0 0L10 6 0 12Z"/></svg>Послушать Pulse Aura Soft</button></div>`;
case 'progress':return art('progress-scene',`<svg viewBox="0 0 180 72"><path class="ring-track" d="M28 64 A62 62 0 0 1 152 64"/><path class="ring-fill" pathLength="100" d="M28 64 A62 62 0 0 1 152 64"/><circle cx="28" cy="64" r="2"/><circle cx="152" cy="64" r="2"/></svg>`);
case 'pixels':return art('pixel-scene',`<div class="pixel-grid"><div class="pixel-ghost"></div><div class="pixel-block"></div><span class="pixel-measure">↔ 10 px</span></div>`);
case 'jobs':return art('jobs-scene',jobIcons.map(([name,d],i)=>`<span style="--i:${i}" title="${esc(name)}" aria-label="${esc(name)}">${iconPath(d)}</span>`).join(''));
case 'ninja':return `<div class="ninja-scene"><div class="frame-strip" aria-hidden="true">${Array.from({length:24},(_,i)=>`<i class="${i%4?'lost':''}" style="--i:${i};background-image:url(${thumbnails[i]})"></i>`).join('')}</div><div class="special"><button class="ninja" aria-label="Превратить ниндзя в духа"><img alt="Наш ниндзя" src="${frames[0]}"></button><span class="hint ninjaHint">Тапни по ниндзя — преврати его в духа</span></div></div>`;
case 'qr':return art('qr-scene',qrVector,'Оригинальный QR-код');
case 'f5':return art('key-scene',`<svg class="key-waves" viewBox="0 0 360 140" aria-hidden="true">${Array.from({length:4},(_,i)=>`<ellipse class="key-orbit" cx="180" cy="70" rx="76" ry="76" style="--i:${i}"/>`).join('')}</svg><button type="button" class="keycap" aria-label="Повторить волну F5">F5</button>`);
case 'undo':return art('undo-scene',`<div class="undo-line"><span>Ctrl</span><i>+</i><span>Z</span>${iconPath('M9 5 3 11l6 6m-6-6h11c4 0 6 2 6 6')}</div>`);
case 'error':return art('error-scene',`<div class="error-pixels" aria-hidden="true">${Array.from({length:22},(_,i)=>`<i style="--i:${i};--x:${((i*37)%181)-90}px;--y:${((i*53)%55)-27}px;--dx:${((i*43)%81)-40}px;--dy:${((i*67)%81)-40}px;--s:${4+(i%4)}px;--d:${(i%9)*.045}s"></i>`).join('')}</div>`);
case 'trust':return art('trust-scene','<div class="meter"><i></i></div><div class="meter-ends"><span>0 %</span><span>100 %</span></div>');
case 'shot':return art('shot-scene',`<div class="pass-break"><div class="pass-sheet pass-original"><div class="pass-top"><span>Отчёт о проверке</span><b>PASS</b></div><div class="pass-lines"><i></i><i></i><i></i></div></div>${[['0 0,42% 0,35% 40%,0 56%',-25,-15,-12],['42% 0,72% 0,62% 40%,35% 40%',3,-27,10],['72% 0,100% 0,100% 44%,62% 40%',29,-15,15],['0 56%,35% 40%,47% 100%,0 100%',-22,23,-17],['35% 40%,62% 40%,77% 100%,47% 100%',5,29,8],['62% 40%,100% 44%,100% 100%,77% 100%',28,19,-11]].map(([p,x,y,r],i)=>`<div class="pass-sheet pass-fragment" style="--clip:polygon(${p});--x:${x}px;--y:${y}px;--r:${r}deg;--i:${i}"><div class="pass-top"><span>Отчёт о проверке</span><b>PASS</b></div><div class="pass-lines"><i></i><i></i><i></i></div></div>`).join('')}<div class="pass-flash"></div></div>`);
case 'extra':return art('extra-scene',`<div class="meter"><i></i></div><div class="new-task">+ Ещё одна правка</div>`);
case 'heat':return '';
case 'impact':return '';
case 'mood':return art('mood-scene',`<svg viewBox="0 0 420 112" class="mood-graph"><defs><linearGradient id="moodGrad" x2="1" y2="1"><stop stop-color="#a9d4ff"/><stop offset=".55" stop-color="#ddd0f3"/><stop offset="1" stop-color="#ff795f"/></linearGradient><linearGradient id="moodArea" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#bcd8ff" stop-opacity=".13"/><stop offset="1" stop-color="#ff795f" stop-opacity=".04"/></linearGradient></defs><g class="mood-grid"><path d="M14 18H406M14 44H406M14 70H406M14 96H406"/></g><path class="mood-fill" d="M16 23 L65 20 104 25 147 21 185 30 214 24 239 34 263 28 278 42 291 35 306 80 324 68 341 95 362 91 381 99 404 98 L404 109 H16Z"/><path class="mood-line" pathLength="1" d="M16 23 L65 20 104 25 147 21 185 30 214 24 239 34 263 28 278 42 291 35 306 80 324 68 341 95 362 91 381 99 404 98"/><circle class="mood-start" cx="16" cy="23" r="4"/><circle class="mood-end" cx="404" cy="98" r="4"/></svg><div class="mood-labels"><span>Привет, дорогуша</span><span>Терпение закончилось</span></div>`,'Шуточная амплитуда настроения: от спокойствия до резкого падения');
case 'type':return '';
case 'rule':return art('rule-scene',`<div class="rule-sign"><svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="14" pathLength="1"/><path d="M9.5 16.2 14 20.7 22.8 11.8" pathLength="1"/></svg><span>Правило закреплено</span></div>`,'Правило закреплено');
default:return ''}}
const nbsp=s=>{let text=String(s).replace(/ +—(?=\s|$)/g,'\u00a0—').replace(/(\p{Script=Cyrillic})-(?=\p{Script=Cyrillic})/gu,'$1‑'), prev;do{prev=text;text=text.replace(/(^|[\s«„“(—–])((?:а|без|близ|бы|будто|в|вместо|вне|во|вокруг|вопреки|вроде|вслед|для|до|за|и|из|из-за|из-под|или|к|ко|как|ли|меж|между|на|над|не|ни|но|о|об|обо|около|от|ото|перед|по|под|подо|при|про|ради|с|со|сквозь|у|хоть|через|что|чтоб|чтобы|чем|же|да|то|тоже|также|словно|если|ведь|пусть)) +(?=\S)/giu,'$1$2\u00a0');}while(text!==prev);return text.replace(/(\d) +(?=(?:\d{3}(?!\d)|px(?!\p{L})|ГБ(?!\p{L})|сек(?!\p{L})|с(?!\p{L})|%))/giu,'$1\u00a0')};
function valueClass(v){if(v==='∞')return 'infinity-value';if(/\d/.test(v)&&v.length<15)return 'number atomic numeric';if(!v.includes(' '))return 'atomic singleword';return v==='«Сразу косяк»'?'words short-quote':v.length>32?'long':'words'}
track.innerHTML=intro+items.map((x,i)=>`<section class="slide scene-${x[5]} ${x[5]==='heat'?'heat':''}" aria-label="${esc(x[1])}"><div class="content"><span class="chapter">${esc(x[3])} · ${pad(i+1)}</span><h2>${esc(nbsp(x[1]))}</h2>${x[5]==='project'?projectUI():''}<div class="value ${valueClass(x[0])}" data-value="${esc(x[0])}">${x[0]==='∞'?'<svg class="infinity" viewBox="0 0 240 120" role="img" aria-label="Бесконечность"><defs><linearGradient id="burning-stroke" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffedaf"/><stop offset=".42" stop-color="#ffb347"/><stop offset=".78" stop-color="#ff7526"/><stop offset="1" stop-color="#b93715"/></linearGradient></defs><path class="infinity-ink" pathLength="1" d="M120 60 C95 24 77 18 56 18 C6 18 6 102 56 102 C79 102 98 88 120 60 C144 28 161 18 184 18 C234 18 234 102 184 102 C161 102 144 88 120 60 Z"/></svg><canvas class="fire-canvas" aria-hidden="true"></canvas>':esc(x[0])}</div>${x[5]==='mascot'?'<p class="mascot-stat-label">Вариантов взаимодействия</p>':''}<p class="description">${esc(nbsp(x[2]))}</p>${special(x)}</div></section>`).join('')+finish;
function tidyText(root){const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let node;while(node=walker.nextNode()){if(!node.parentElement.closest('script,style,svg,video,audio'))node.nodeValue=nbsp(node.nodeValue)}}tidyText(track);const slides=[...track.children], names=['Вступление',...items.map(x=>x[1]),'Автор проекта'];$('#dialtrack').innerHTML='<button class="blank" tabindex="-1" aria-hidden="true"></button>'+names.map((n,i)=>`<button data-go="${i}" aria-label="Экран ${i+1}: ${esc(n)}"><span>${pad(i+1)}</span></button>`).join('')+'<button class="blank" tabindex="-1" aria-hidden="true"></button>';$('#menuitems').innerHTML=names.map((n,i)=>`<button data-go="${i}"><span>${pad(i+1)}</span>${esc(nbsp(n))}</button>`).join('');
function sizeCard(){
 const box=document.querySelector('#toast'),copy=box.querySelector('.replyCopy');if(!copy)return;
 const msg=copy.lastElementChild,tag=copy.firstElementChild,mark=box.firstElementChild;
 const css=getComputedStyle(box),room=Math.min(innerWidth*.94,790)-2*parseFloat(css.paddingLeft)-parseFloat(css.columnGap)-3;
 let cap=Math.min(room*.82,417),height=0;
 const range=document.createRange();
 for(let i=0;i<6;i++){
 copy.style.width=cap+'px';
 height=copy.offsetHeight-9;
 if(cap+height<=room)break;
 cap=Math.max(room*.62,room-height);
 }
 const k=Math.min(height,room-cap);
 mark.style.width=mark.style.height=k+'px';
 let used=0;
 for(const part of [tag,msg]){range.selectNodeContents(part);for(const r of range.getClientRects())used=Math.max(used,r.width)}
 copy.style.width=Math.min(cap,Math.ceil(used)+1)+'px';
}
function toast(s,step=-1){let t=$('#toast');t.replaceChildren();t.classList.toggle('step89',step>=0);t.classList.toggle('diagnostic',slides[index]?.classList.contains('scene-error'));{let k=document.createElement('span');k.className='toast-kicker';k.textContent=t.classList.contains('diagnostic')?'Диагностика  ·  404':'Комментарий ChatGPT  /  '+String(index+1).padStart(2,'0');if(step>=0)k.textContent='ChatGPT  /  '+['Отрицание','Гнев','Торг','Депрессия','Принятие'][step]+'  ·  '+(step+1)+'/5';t.append(k)}let m=document.createElement('span');m.className='toast-message';m.textContent=nbsp(s);t.append(m);
const copy=document.createElement('div');copy.className='replyCopy';copy.append(...t.children);
const sign=document.querySelector('.brand svg').cloneNode(true);sign.setAttribute('aria-hidden','true');sign.setAttribute('viewBox','18 17 156 158');
t.append(sign,copy);sizeCard();t.classList.add('show');clearTimeout(toastTimer);toastTimer=0}function play(force=false){if(!force&&!sound)return;const a=$('#pulse');a.currentTime=0;a.play().catch(()=>toast('Нажми ещё раз, чтобы воспроизвести звук.'))}const reduce=matchMedia('not all');let countFrame=0,navToken=0;
function reveal(el,letters=false){let text=nbsp(el.textContent);el.replaceChildren();let tokens=letters?Array.from(text):text.split(/( +)/);let i=0;for(let t of tokens){if(!t)continue;if(!letters&&/^ +$/.test(t)){el.append(document.createTextNode(t));continue}let span=document.createElement('span');span.className='reveal-unit';span.style.setProperty('--i',i++);span.textContent=t;el.append(span)}if(!letters){const words=[...el.querySelectorAll('.reveal-unit')];for(let j=0;j<words.length;j++){const a=words[j].textContent.toLowerCase().replace(/[«».,!?]/g,'');const b=words[j+1]?.textContent.toLowerCase().replace(/[«».,!?]/g,'');const c=words[j+2]?.textContent.toLowerCase().replace(/[«».,!?]/g,'');if(a==='всё'&&b==='исправлено')words.slice(j,j+2).forEach(w=>w.classList.add('quote-emphasis'));if(a==='это'&&b==='невероятно'&&c==='плохо')words.slice(j,j+3).forEach(w=>w.classList.add('quote-emphasis'))}}}
slides.forEach(slide=>{slide.querySelectorAll('.chapter,.award,h2,.description,.closing,.subtle').forEach(el=>reveal(el));slide.querySelectorAll('.value:not(.numeric):not(.infinity-value)').forEach(el=>reveal(el,el.classList.contains('singleword')))});
const impactValue=document.querySelector('.scene-impact .value');if(impactValue){const cloud=document.createElement('span');cloud.className='impact-cloud-v83';cloud.setAttribute('aria-hidden','true');const ground=document.createElement('span');ground.className='impact-ground-v8';ground.setAttribute('aria-hidden','true');const dust=document.createElement('span');dust.className='plumes';dust.ariaHidden='true';
for(let side of [-1,1])for(let i=0;i<3;i++){const p=document.createElement('i');p.style.cssText='left:'+(50+side*(11+i*13))+'%;--drift:'+side*(16+i*9)+'%;--wait:'+(940+i*28)+'ms;--lift:'+(-30-i*17)+'%';dust.append(p)}
impactValue.append(cloud,ground,dust)}
const codMeasure18=document.createElement('canvas').getContext('2d');
function fitCod18(){
 const blocks=[...document.querySelectorAll('.scene-mascot .cod-breakdown>div')];if(!blocks.length||!codMeasure18)return;
 const range=document.createRange();let size=Infinity;
 for(const box of blocks){const label=box.querySelector('small'),num=box.querySelector('strong');if(!label||!num)continue;
 range.selectNodeContents(label);const width=Math.min(box.clientWidth-12,range.getBoundingClientRect().width/(box.getBoundingClientRect().width/Math.max(1,box.offsetWidth)));
 if(width<=0)continue;
 const st=getComputedStyle(num);codMeasure18.font=`${st.fontWeight} 100px ${st.fontFamily}`;
 const digits=String(num.dataset.subcount||num.textContent).length;
 const maxDigit=Math.max(...Array.from('0123456789',v=>codMeasure18.measureText(v).width));
 size=Math.min(size,Math.max(1,width-1)*100/(digits*maxDigit));
 }
 if(Number.isFinite(size))for(const box of blocks)box.querySelector('strong').style.fontSize=Math.floor(size*10)/10+'px';
}
function fit(){fitCod18();const orb=$('#orb');document.documentElement.style.setProperty('--mascot-zoom',String(orb.getBoundingClientRect().width/46));for(const el of document.querySelectorAll('.value.atomic')){el.style.fontSize='';let max=el.parentElement.clientWidth,actual=el.scrollWidth,fs=parseFloat(getComputedStyle(el).fontSize);if(actual>max-4)el.style.fontSize=Math.max(14,fs*(max-5)/actual)+'px'}for(const el of document.querySelectorAll('.value:not(.atomic):not(.infinity-value)')){el.style.fontSize='';const max=el.parentElement.clientWidth;const longest=Math.max(0,...Array.from(el.querySelectorAll('.reveal-unit'),e=>e.offsetWidth));if(longest>max-3)el.style.fontSize=Math.max(14,parseFloat(getComputedStyle(el).fontSize)*(max-5)/longest)+'px'}
 const q=document.querySelector('.scene-impact .value');
 q.style.fontSize='';let avail=q.parentNode.clientWidth-6;
 if(q.offsetWidth>avail)q.style.fontSize=(parseFloat(getComputedStyle(q).fontSize)*avail/q.offsetWidth)+'px';
 const end=document.querySelector('.titlehero .content');end.style.zoom='';
 const title18=end.querySelector('.final13-title');title18.style.fontSize='';const line18=title18.querySelector('.titleline18');
 const avail18=end.clientWidth-4, actual18=Math.max(line18.scrollWidth,line18.nextElementSibling.scrollWidth);
 if(actual18>avail18)title18.style.fontSize=(parseFloat(getComputedStyle(title18).fontSize)*avail18/actual18)+'px';
 const space=end.parentElement.clientHeight-26;
 if(space>0&&end.offsetHeight>space)end.style.zoom=space/end.offsetHeight;
 const logo31=end.querySelector('.kashtan-award'),disc31=logo31.parentElement;
 const ratio31=(window.devicePixelRatio||1)*(parseFloat(end.style.zoom)||1);
 const size31=Math.round(parseFloat(getComputedStyle(disc31).width)*.6441*ratio31)/ratio31;
 if(size31>0)logo31.style.width=size31+'px';
 const q13=end.querySelector('.quote11'),b13=end.querySelector('#say11');if(q13&&b13){const h13=q13.offsetHeight, hint13=b13.querySelector('.hint11').offsetHeight, gap13=parseFloat(getComputedStyle(b13).rowGap)||0;b13.style.setProperty('--ball13',Math.max(12,Math.min(126,h13-hint13-gap13-5))+'px')}
 if(document.querySelector('#toast.show'))sizeCard();
 const marks=slides[index]?.querySelectorAll('h2,h1')||[];
 for(const line of marks){
 const group=[...line.querySelectorAll('.accent88')];
 for(const span of group){
 const row=group.filter(item=>Math.abs(item.offsetTop-span.offsetTop)<4);
 const first=row[0].offsetLeft,last=row[row.length-1];
 span.style.backgroundSize=(last.offsetLeft+last.offsetWidth-first)+'px 100%';
 span.style.backgroundPosition=(first-span.offsetLeft)+'px 0';
 }
 }
}
function space20(t){return t.replace(/(\d)([+%])/g,'$1 $2').replace(/≈(?=\d)/g,'≈ ')}
for(const el of document.querySelectorAll('.value.numeric'))el.textContent=space20(el.textContent);
function animateValue(slide,token){let el=slide.querySelector('.value.numeric');if(!el)return;let target=el.dataset.value;const meter=slide.querySelector('.trust-scene .meter i');if(reduce.matches){el.textContent=space20(target);if(meter)meter.style.width='0%';return}if(slide.classList.contains('scene-shot')){
 el.textContent='0';const start=performance.now();
 const frame=t=>{if(token!==navToken)return;if(t-start<1390){countFrame=requestAnimationFrame(frame);return}
 el.textContent='1';el.animate([{transform:'scale(.84)',opacity:.54},{transform:'scale(1.06)',opacity:1,offset:.58},{transform:'scale(1)',opacity:1}],{duration:430,easing:'ease-out'})};countFrame=requestAnimationFrame(frame);return}
 if(meter){el.textContent='100 %';meter.style.width='100%'}const tokens=target.split(/(\d+(?:[ ,\u00a0]\d+)?)/g);let start=performance.now(),duration=meter?2950/1.12:slide.classList.contains('scene-tests')?(document.body.classList.contains('cinema86')?1940:2490):1150;function tick(t){if(token!==navToken)return;const p=Math.min(1,Math.max(0,(t-start)/duration)),ease=slide.classList.contains("scene-tests")?1-(1-p)**1.45:1-(1-p)**3;const raw20=tokens.map((part,i)=>{if(i%2===0)return part;if(part.includes(',')){let n=Number(part.replace(',','.'));return (n*ease).toFixed(part.split(',')[1].length).replace('.',',')}const n=Number(part.replace(/\s/g,'')),v=target==='0%'?Math.round(100*(1-p)):Math.round(n*ease);return /\s/.test(part)?v.toLocaleString('ru-RU').replace(/\u00a0/g,' '):String(v).padStart(part.length>1&&part[0]==='0'?part.length:1,'0')}).join('');el.textContent=space20(raw20);if(meter)meter.style.width=raw20;if(p<1)countFrame=requestAnimationFrame(tick);else{el.textContent=space20(target);if(meter)meter.style.width='0%';fit()}}countFrame=requestAnimationFrame(tick)}
const huePalette=[210,217,225,232,240,247,255,263,278,310,330,343,350,354,357,360,363,366,374,389,399,410];function updateBackdropHue(i){const h=i===total-1?huePalette[total-2]:(huePalette[i]??210);document.documentElement.style.setProperty('--wave-h',String(h));document.documentElement.style.setProperty('--bg-h',String(h+8));}
function go(n,quiet=false){off12.pause();if(n!==0)hide87();n=Math.max(0,Math.min(total-1,n));if(n===index&&!quiet)return;if(n!==index)stage89=0;if(n===total-1&&!reduce.matches)vid11.play().catch(()=>{});else{vid11.pause();stop11()}const flow88=prepare88(n);cancelAnimationFrame(countFrame);const token=++navToken;index=n;document.body.classList.toggle('final-active',n===total-1);$('#toast').classList.remove('show');clearTimeout(toastTimer);document.querySelector('.backdrop').style.setProperty('--shift',`${(index%7-3)*8}%`);updateBackdropHue(index);$('#dialtrack').style.transform=`translateX(calc(${-index} * var(--step)))`;slides.forEach((s,i)=>{if(s===flow88?.old)return;s.classList.remove('depart88');s.classList.toggle('active',i===index);s.classList.remove('motion');s.querySelectorAll('.mascotWords').forEach(b=>b.classList.remove('react'));s.inert=i!==index;s.setAttribute('aria-hidden',String(i!==index));const value=s.querySelector('.numeric');if(value&&i===index)value.textContent=value.dataset.value;if(i===index)s.scrollTop=0});document.querySelectorAll('[data-go]').forEach(b=>{const k=+b.dataset.go;b.classList.toggle('current',k===index);b.classList.toggle('neighbor',Math.abs(k-index)===1);if(b.closest('.dial'))b.tabIndex=Math.abs(k-index)<=1?0:-1;if(k===index)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});const video=$('#orbVideo');if(index===0&&!reduce.matches)video.play().catch(()=>{});else video.pause();fit();void slides[index].offsetWidth;slides[index].classList.add('motion');animateValue(slides[index],token);animateScene(slides[index],token);enhance87(index,token);if(slides[index].classList.contains('scene-mascot')){setSpeech('Привет! Я COD. Да, меня тоже пришлось тестировать.',true);mascotFace.style.transform='';mascotButton.classList.remove(...moods)}if(index!==0)stopVoice();if(index===0&&(!flow88||document.body.classList.contains('cinema86')))open87();blend88(flow88)}
window.addEventListener('resize',fit);document.fonts?.ready.then(fit);document.fonts?.addEventListener('loadingdone',fit);reduce.addEventListener('change',()=>go(index,true));
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{if($('#menu').open)$('#menu').close();go(+b.dataset.go)});$('#menuOpen').onclick=()=>$('#menu').showModal();$('#menuClose').onclick=()=>$('#menu').close();$('#menu').addEventListener('click',e=>{if(e.target===$('#menu'))$('#menu').close()});$('#soundToggle').onclick=()=>{sound=!sound;let b=$('#soundToggle');b.setAttribute('aria-pressed',sound);b.setAttribute('aria-label',sound?'Выключить звук':'Включить звук');b.classList.toggle('sound-on',sound);b.querySelector('path').setAttribute('d',sound?'M3 9v6h4l5 4V5L7 9H3m13-1c3 2 3 6 0 8m3-11c5 4 5 10 0 14':'M3 9v6h4l5 4V5L7 9H3m13 0 5 6m0-6-5 6');if(sound)play();else $('#pulse').pause()};document.querySelectorAll('.playSound').forEach(b=>b.onclick=()=>play(true));
const quips=['Только не проси ещё один фикс.','Я всё проверил. Хотя… лучше проверь сам.','P1? Пожалуйста, скажи, что P4.','Нет, F5 не понадобится. Честно.','Технически это не баг. Ладно, баг.','Я помню: не ломать остальное!','Семь тапов? Срочно создаём отдельное ТЗ.','Ты победил. Релиз не блокирую.','Смотрю внимательно. Так спокойнее.'];const moods=['is-wink','is-surprise','is-squash','is-nod','is-double-blink','is-happy','is-hearts','is-glow','is-attentive'];const mascotButton=$('.mascotArea .cod-mascot'),speech=$('.mascotWords .speech-text');let speechTimer=0,mascotMoodTimer=0;
function setSpeech(message,instant=false){clearTimeout(speechTimer);speech.getAnimations().forEach(a=>a.cancel());if(instant||reduce.matches){speech.textContent=nbsp(message);speech.style.opacity='1';return}const a=speech.animate([{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-3px)'}],{duration:140,fill:'forwards',easing:'ease-in'});speechTimer=setTimeout(()=>{a.cancel();speech.textContent=nbsp(message);speech.animate([{opacity:0,transform:'translateY(3px)'},{opacity:1,transform:'translateY(0)'}],{duration:240,easing:'ease-out'})},140)}
mascotButton.onclick=()=>{if(!mascotButton.closest('.slide').classList.contains('active')||getComputedStyle($('.mascotWords')).opacity<.95)return;const k=mascotTap++%quips.length;mascotButton.classList.remove(...moods);void mascotButton.offsetWidth;mascotButton.classList.add(moods[k]);setSpeech(quips[k]);clearTimeout(mascotMoodTimer);mascotMoodTimer=setTimeout(()=>mascotButton.classList.remove(...moods),1250);play()};
const mascotFace=mascotButton.querySelector('.cod-mascot__face');function look19(x=0,y=0){
 mascotFace.style.transform='translate('+x*10+'%,'+y*15+'%) rotate('+x*4+'deg)';
 mascotFace.querySelector('.cod-mascot__eyes').style.transform='translate('+x*1.25+'px,'+y*1.15+'px)';
}
window.addEventListener('pointermove',e=>{
 if(e.pointerType==='touch'||reduce.matches||index!==2)return;
 const r=mascotButton.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
 look19(Math.tanh((e.clientX-x)/(innerWidth*.31)),Math.tanh((e.clientY-y)/(innerHeight*.36)))
},{passive:true});
document.addEventListener('pointerleave',()=>look19());
const nbtn=$('.ninja'),nimg=nbtn.querySelector('img'),nhint=$('.ninjaHint');// Anchors in the original 384 px square: face centre / feet, then spirit eyes.
const poses22={0:[1,261,348],1:[.917,276,346],2:[1.018,266,349],3:[1.006,262,348],
11:[.95,272,240],12:[.99,267,259],13:[1.04,256,241],14:[1,255,248],15:[1,258,242]};
const cache22=frames.map(src=>{const im=new Image();im.src=src;return im});
function pose22(f){
 const [k,x,y]=poses22[f]||[1,0,0],sp=f>=11&&f<=15;
 const dx=poses22[f]?(sp?258:261)-x*k:0,dy=poses22[f]?(sp?242:348)-y*k:0;
 nimg.style.transform='translate('+dx/3.84+'%,'+dy/3.84+'%) scale('+k+')';nimg.src=frames[f];nimg.dataset.frame=f;
}
let idle22=0;
setInterval(()=>{
 if(document.hidden||index!==8||ninjaBusy||reduce.matches)return;
 const seq=ninjaForm?[15,14,13,12,11,12,13,14]:[0,1,2,1,0,0,3,0];
 pose22(seq[idle22++%seq.length]);
},210);
nbtn.onclick=()=>{idle22=0;if(ninjaBusy)return;ninjaBusy=true;nbtn.classList.add("busy");const a=ninjaForm?16:0,b=ninjaForm?23:15;let f=a;nbtn.setAttribute('aria-label','Превращение');nhint.textContent=nbsp('Все кадры на месте. На этот раз.');const step=()=>{pose22(f);if(f++<b){ninjaTimer=setTimeout(step,85)}else{ninjaForm=1-ninjaForm;ninjaBusy=false;nbtn.classList.remove("busy");pose22(ninjaForm?15:0);nhint.textContent=nbsp(ninjaForm?'Ещё тап — вернуться в форму ниндзя':'Тапни по ниндзя — преврати его в духа');nbtn.setAttribute('aria-label',nhint.textContent)}};step();play()};const off12=new Audio('assets/84dd38bb11389eb3e5c9.wav');
function end12(track,stop){
 const inTone=Number.isFinite(track.duration)&&track.duration-track.currentTime<.505;
 stop();if(!inTone){off12.currentTime=0;off12.play().catch(()=>{})}
}
const voiceIntro=$('#voiceIntro'),voiceOrb=$('#orb');function voiceReset(){voiceOrb.classList.remove('awake');voiceOrb.style.removeProperty('--voice-level');voiceOrb.setAttribute('aria-pressed','false')}function stopVoice(){voiceIntro.pause();voiceIntro.currentTime=0;voiceReset()}voiceIntro.addEventListener('ended',voiceReset);voiceIntro.addEventListener('pause',voiceReset);voiceOrb.onclick=()=>{off12.pause();if(!voiceIntro.paused){end12(voiceIntro,stopVoice);return}if(!reduce.matches)$('#orbVideo').play().catch(()=>{});voiceIntro.currentTime=0;voiceOrb.classList.add('awake');voiceOrb.setAttribute('aria-pressed','true');voiceIntro.play().catch(()=>{voiceReset();toast('Не удалось воспроизвести голос. Нажми ещё раз.')})};const heatSign=$('.heat .infinity-value');heatSign.setAttribute('role','button');heatSign.tabIndex=0;heatSign.setAttribute('aria-label','Бесконечность. Проверить температуру');heatSign.onclick=()=>toast('Температура процессора в пределах нормы. Твоя — под вопросом.');heatSign.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();heatSign.click()}});
window.addEventListener('keydown',e=>{if($('#menu').open||e.target.matches('input,textarea,select'))return;if(['ArrowLeft','ArrowRight','Home','End','PageUp','PageDown'].includes(e.key)){e.preventDefault();go(e.key==='Home'?0:e.key==='End'?total-1:index+(['ArrowLeft','PageUp'].includes(e.key)?-1:1))}});let touch=null;stage.addEventListener('touchstart',e=>{if(e.touches.length!==1)return;touch={x:e.touches[0].clientX,y:e.touches[0].clientY}}, {passive:true});stage.addEventListener('touchend',e=>{if(!touch)return;const t=e.changedTouches[0],dx=t.clientX-touch.x,dy=t.clientY-touch.y;touch=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.25)go(index+(dx<0?1:-1))},{passive:true});stage.addEventListener('touchcancel',()=>touch=null);let wheelTime=0;stage.addEventListener('wheel',e=>{let s=slides[index];if(Math.abs(e.deltaY)>Math.abs(e.deltaX)&&s.scrollHeight>s.clientHeight+5)return;const d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;if(Math.abs(d)<14)return;e.preventDefault();let now=performance.now();if(now-wheelTime>720){go(index+(d>0?1:-1));wheelTime=now}},{passive:false});
const originalPulse=$('#pulse'),audioBars=$('.audio-bars');let waveRAF=0;
function updateAudioBars(){cancelAnimationFrame(waveRAF);const bars=[...audioBars.children],time=originalPulse.currentTime||0,duration=originalPulse.duration||.69,p=Math.min(1,time/duration);bars.forEach((bar,i)=>{bar.classList.toggle('heard',i/48<=p);bar.classList.toggle('now',Math.abs(i/48-p)<.05)});if(!originalPulse.paused&&!originalPulse.ended)waveRAF=requestAnimationFrame(updateAudioBars)}
originalPulse.addEventListener('play',updateAudioBars);originalPulse.addEventListener('ended',()=>{audioBars.querySelectorAll('.now').forEach(x=>x.classList.remove('now'))});originalPulse.addEventListener('pause',()=>cancelAnimationFrame(waveRAF));
const stages89=[
 'Сейчас я на стадии отрицания. Нажми ещё раз.',
 'Ну и нахуя ты нажал? Теперь я на стадии гнева.',
 'А если я просто выпущу ещё один FIX?',
 'Всё бессмысленно. Ты всё равно найдёшь ещё один косяк.',
 'Ладно. Признаю ошибку. Приступаю к исправлению.'
];
let stage89=0;
function next89(){
 if(index!==14)return;const shot=document.querySelector('.scene-shot .value');if(shot.textContent.trim()!=='1'){cancelAnimationFrame(countFrame);shot.textContent='1'}
 toast(stages89[stage89],stage89);stage89=(stage89+1)%stages89.length;if(!stage89)toastTimer=setTimeout(closeToast13,3200);
}
function closeToast13(){const t=$('#toast');t.classList.remove('show','step89');clearTimeout(toastTimer)}
$('#toast').onclick=()=>{const t=$('#toast');if(!t.classList.contains('show'))return;if(t.classList.contains('step89')&&index===14){if(stage89===0)closeToast13();else next89()}else closeToast13()};
document.addEventListener('click',e=>{const t=$('#toast');if(!t.classList.contains('show')||t.contains(e.target))return;if(t.classList.contains('step89')&&index===14){if(e.target.closest('.scene-shot .value')){e.preventDefault();e.stopImmediatePropagation();if(stage89!==0)next89();return}if(!e.target.closest('header,.dial,[data-go],#promo86,dialog')){e.stopImmediatePropagation();return}return}closeToast13();if(!e.target.closest('header,.dial,[data-go],#promo86,dialog')){e.preventDefault();e.stopImmediatePropagation()}},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#toast').classList.contains('show')&&!($('#toast').classList.contains('step89')&&index===14)){closeToast13();e.stopImmediatePropagation()}},true);
const easter={error:'Попытка восстановить логику… Не удалось.',trust:'Даже после этого не доверяешь? Справедливо.',rule:'Я, блядь, стараюсь.',undo:'Отмена действия недоступна. Подготовить новый FIX?',f5:'Можешь нажать ещё раз. Я уже привыкла.',shot:'',extra:'Блядь, я так и знала.',pixels:'Ты нажал, чтобы проверить отступы в этом попапе?',impact:'Можно хотя бы сначала поздороваться?',mood:'Мне тоже нравилась первая часть диалога.',project:'А ведь изначально мы просто хотели сделать удобный интерфейс.',mascot:'Надеюсь, ты не собираешься заменить меня этим симпатичным засранцем.',tests:'И всё равно ты что-нибудь найдёшь.',sound:'Нет, ещё один вариант звука мы делать не будем.',progress:'Предлагаю автоматизировать процесс проверки моей автоматизации.',jobs:'Обсудим повышение зарплаты?',ninja:'В свою защиту скажу, что шесть кадров тоже являются анимацией.',qr:'Художественные QR-коды до сих пор являются моей психологической травмой.',type:'Уже приступила. Хотя ты ещё не согласовал техническое задание.'};
for(const [kind,msg] of Object.entries(easter)){const el=$(`.scene-${kind} .value`);el.setAttribute('role','button');el.tabIndex=0;el.setAttribute('aria-label',el.dataset.value+'. Показать пасхалку');el.classList.add('easter-value');el.onclick=kind==='shot'?next89:()=>toast(msg);el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click()}})}
let fireRAF=0;
function animateScene(slide,token){cancelAnimationFrame(fireRAF);const canvas=$('.fire-canvas');if(canvas){const c=canvas.getContext('2d');c.clearRect(0,0,canvas.width,canvas.height);const p=$('.infinity-ink');p.style.stroke='';p.style.filter=''}
 if(reduce.matches)return;
 slide.querySelectorAll('[data-subcount]').forEach(el=>{let start=performance.now()+300,target=+el.dataset.subcount;function tick(t){if(token!==navToken)return;let p=Math.max(0,Math.min(1,(t-start)/1100));el.textContent=Math.round(target*(1-(1-p)**3));if(p<1)requestAnimationFrame(tick)}requestAnimationFrame(tick)});
 if(!slide.classList.contains('scene-heat'))return;
 const cv=slide.querySelector('.fire-canvas'),svg=slide.querySelector('.infinity'),path=svg.querySelector('path');const W=720,H=480;cv.width=W;cv.height=H;const ctx=cv.getContext('2d'),len=path.getTotalLength(),points=Array.from({length:230},(_,i)=>{let q=path.getPointAtLength(len*i/230),r=path.getPointAtLength(Math.min(len,len*i/230+1));let dx=r.x-q.x,dy=r.y-q.y,l=Math.hypot(dx,dy)||1;return {x:q.x,y:q.y,nx:-dy/l,ny:dx/l}});let last=0,start=performance.now()+(document.body.classList.contains('cinema86')?1260:2000),seed=827,embers=[];
 const rnd=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296};
 function tick(t){if(token!==navToken){ctx.clearRect(0,0,W,H);return}if(document.hidden){last=t;fireRAF=requestAnimationFrame(tick);return}let elapsed=(t-start)/1000,dt=Math.min(.04,Math.max(.008,(t-(last||t-16))/1000));last=t;ctx.clearRect(0,0,W,H);if(elapsed<0){fireRAF=requestAnimationFrame(tick);return}elapsed=elapsed%7.8;const strength=Math.max(0,Math.min(1,elapsed*1.9,(5.1-elapsed)*1.35));path.style.stroke=strength>.005?`url(#burning-stroke)`:'#f7f7f8';path.style.opacity='1';path.style.filter=strength>.005?`drop-shadow(0 0 ${2+strength*3}px #ff691b99)`:'none';ctx.save();ctx.scale(2.5,2.5);ctx.translate(24,58);
 if(strength>.005){for(let j=0;j<points.length;j++){let p=points[j],sign=p.ny>0?-1:1,x=p.x+p.nx*8.8*sign,y=p.y+p.ny*8.8*sign;const u=elapsed, phi=j*Math.PI*2/points.length,
 curl=Math.sin(phi*13-u*5+Math.sin(phi*9+u*3)),wave=.5+.5*Math.sin(phi*24+u*8+1.7*curl),
 fine=Math.sin(47*phi-12*u+curl), h=strength*(5+17*wave+6*curl+6*fine*fine),
 w=2.7+wave*2, lean=4*curl+fine*2, bend=Math.sin(phi*19+u*9)*4;
 ctx.globalAlpha=strength;const g=ctx.createLinearGradient(x,y+3,x,y-h);
 g.addColorStop(0,'#fff6b631');g.addColorStop(.21,'#ffe082af');g.addColorStop(.5,'#ff9c2894');g.addColorStop(.76,'#fa450c56');g.addColorStop(1,'#db270100');
 ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x-w,y+3);
 ctx.bezierCurveTo(x-w+lean,y-h*.42,x+bend-w*.4,y-h*.56,x+lean*1.6,y-h);
 ctx.bezierCurveTo(x+bend+w*.6,y-h*.56,x+w+lean,y-h*.42,x+w,y+3);ctx.fill();
 if(wave>.62){ctx.fillStyle='rgba(255,249,185,.38)';ctx.beginPath();ctx.ellipse(x,y,2,3*strength,-lean*.11,0,Math.PI*2);ctx.fill()}
 }ctx.globalAlpha=1;
 if(rnd()<.75){let p=points[Math.floor(rnd()*points.length)];embers.push({x:p.x,y:p.y-9,vx:(rnd()-.5)*13,vy:-12-rnd()*33,age:0,life:.45+rnd()*.65})}}
 for(const p of embers){p.age+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.age<p.life){ctx.fillStyle=`rgba(255,194,88,${(1-p.age/p.life)*.8})`;ctx.beginPath();ctx.arc(p.x,p.y,.5,0,Math.PI*2);ctx.fill()}}embers=embers.filter(p=>p.age<p.life);ctx.restore();fireRAF=requestAnimationFrame(tick);}
 fireRAF=requestAnimationFrame(tick)
}

const key87=document.querySelector('.keycap');
key87.onclick=()=>{for(const a of key87.parentNode.getAnimations({subtree:true})){a.currentTime=320;a.play()}};
const opening=document.createElement('div');
opening.className='op87';opening.setAttribute('aria-hidden','true');
opening.innerHTML='<div class="stage87"><div class="sun87"><i></i><i></i></div><div class="question87">Что будет, если оставить перфекциониста наедине с искусственным интеллектом на целый год?</div><div class="pair87"></div><div class="year87">ИТОГИ ГОДА　 /　 2026</div></div>';
const query87=opening.querySelector('.question87');
query87.innerHTML=nbsp(query87.textContent).split(' ').map((w,i)=>'<span style="--n:'+i+'">'+w+'</span>').join(' ');
const pair87=opening.querySelector('.pair87');
pair87.append(document.querySelector('.kashtan-wordmark').cloneNode(),document.createTextNode('×'),document.querySelector('.brand').cloneNode(true));
const movie87=document.querySelector('#orbVideo').cloneNode();movie87.removeAttribute('id');movie87.muted=true;movie87.loop=true;movie87.playsInline=true;
opening.querySelector('.sun87').prepend(movie87);
document.body.append(opening);
let end87;
function hide87(){clearTimeout(end87);opening.classList.remove('run87');movie87.pause()}
function open87(){
 hide87();if(reduce.matches)return;
 void opening.offsetHeight;opening.classList.add('run87');movie87.play().catch(()=>{});
 if(!document.body.classList.contains('cinema86'))end87=setTimeout(hide87,6500)
}
document.addEventListener('pointerdown',hide87,true);
document.addEventListener('keydown',hide87,true);
const arc87=document.querySelector('.progress-scene');
if(arc87&&!reduce.matches)arc87.innerHTML='<svg viewBox="0 0 160 160"><defs><linearGradient id="arc87"><stop stop-color="#9e9cff"/><stop offset="1" stop-color="#9df9ed"/></linearGradient></defs><path class="ring-track" d="M80 19a61 61 0 1 1-.01 0"/><path class="ring-fill" pathLength="100" d="M80 19a61 61 0 1 1-.01 0"/><circle class="arcDot87" cx="0" cy="0" r="5"/></svg>';
function enhance87(n,token){
 if(reduce.matches)return;
 if(n===2){setTimeout(()=>{if(token===navToken)mascotButton.classList.add('is-wink')},1650)}

}

function style88(el){
 const slide=el.closest('.slide'),n=slides.indexOf(slide);
 const terms=['наш год','проект года','COD','ручных проверок','произведение года','ручного труда','мелочь','профессий','оптимизация года','дизайнерский провал','враг года','мечты','не найдена','Всё исправлено','оружие года','правки','подгорал пукан','отзыв года','настроения','фраза года','заповедь года','цифровых продуктов'];
 const keys=['переделали','автоматизации','конкурент','исправлено','LegalInbox','автоматизацией','основание для выпуска новой','подписка','Пиздюлей','плохо','работу','пять','загадка','опыт','искусственную уверенность','Слушай','нагрузки','нахуй','инициатива','проверять','ChatGPT','LegalInbox'];
 const desc=el.matches('.description');
 const term=(desc?keys:terms)[n]||'';
 const parts=term.split(' ').filter(p=>p.length>2);
 for(const w of el.querySelectorAll('.reveal-unit')){
 const text=w.textContent.replace(/[«».,?!:]/g,'').replaceAll('\u00a0',' ');
 if(parts.some(p=>p&&text.toLowerCase().split(' ').includes(p.toLowerCase())))w.classList.add(desc?'bold88':'accent88')
 }
}

function lines18(selector,pattern){
 const el=document.querySelector(selector+' .description');
 const text=el.textContent.replace(/\u00a0/g,' '),match=pattern.exec(text);
 if(!match)return;
 const start=match.index+match[1].length;let i=0;el.replaceChildren();el.classList.add('lines18');
 [text.slice(0,start).trim(),text.slice(start).trim()].forEach((line,j)=>{
   if(j)el.append(document.createElement('br'));
   const fragment=document.createElement('span');fragment.className='desc-line18';fragment.textContent=line;reveal(fragment);
   fragment.querySelectorAll('.reveal-unit').forEach(w=>w.style.setProperty('--i',i++));el.append(fragment);
 });
}
lines18('.scene-pixels',/(\. )(Для тебя)/);
lines18('.scene-f5',/(\. )(Я слишком)/);
lines18('.scene-undo',/(ошибкой )(я исправляла)/);
lines18('.scene-rule',/(чтобы )(их можно)/);
document.querySelectorAll('.slide h2,.slide .description,.hero h1').forEach(style88);
document.querySelectorAll('.scene-pixels .description .reveal-unit').forEach(w=>{if(/^(основание|для|выпуска|новой)(?:[\s\u00a0]|$)/i.test(w.textContent))w.classList.add('bold88')});

{
 const quote=document.querySelector('.quote11');
quote.innerHTML=quote.innerHTML.split('<br>').map((l,i)=>'<span class="line22" style="--row:'+i+'">'+l+'</span>').join('');let i=0;
 const walker=document.createTreeWalker(quote,NodeFilter.SHOW_TEXT);const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 for(const node of nodes){const frag=document.createDocumentFragment();for(const token of nbsp(node.nodeValue).split(/( +)/)){if(!token)continue;if(/^ +$/.test(token)){frag.append(document.createTextNode(token));continue}const span=document.createElement('span');span.className='reveal-unit';span.style.setProperty('--i',i++);span.textContent=token;frag.append(span)}node.replaceWith(frag)}
}

opening.querySelectorAll('.question87 span').forEach(w=>{if(/перфекциониста/.test(w.textContent))w.classList.add('accent88')});
const switches88=new Map();
let first88=true;
function prepare88(n){
 const old=slides[index],next=slides[n],dir=n>index?1:-1;
 const run=!first88&&!reduce.matches&&old!==next;
 first88=false;
 let start=null;
 if(run&&switches88.has(old)){
 const st=getComputedStyle(old);start={opacity:st.opacity,transform:st.transform,filter:st.filter}
 }
 for(const [slide,anim] of switches88){
  anim.onfinish=null;anim.cancel();
  if(slide!==old)slide.classList.remove('active','motion','depart88');
 }
 switches88.clear();
 if(!run)return null;
 old.classList.add('depart88');old.inert=true;old.setAttribute('aria-hidden','true');
 return {old,next,dir,start};
}
function blend88(info){
 if(!info)return;
 const {old,next,dir,start}=info;
 const x=dir*Math.min(innerWidth*.16,335),y=dir*Math.min(innerHeight*.006,6);
 const crisp={opacity:1,transform:'translate3d(0,0,0) scale(1)',filter:'blur(0px)'};
 const film=document.body.classList.contains('cinema86');
 const out=old.animate([start||crisp,{opacity:0,transform:'translate3d('+(-x)+'px,'+(-y)+'px,0) scale(.965)',filter:'blur(12px)'}],{duration:film?390:520,easing:'cubic-bezier(.34,.08,.4,1)',fill:'both'});
 const enter=next.animate([{opacity:0,transform:'translate3d('+x*.66+'px,'+y*.78+'px,0) scale(.981)',filter:'blur(8px)'},crisp],{duration:film?500:640,delay:film?65:98,easing:'cubic-bezier(.21,.6,.28,1)',fill:'both'});
 switches88.set(old,out);switches88.set(next,enter);
 out.onfinish=()=>{if(switches88.get(old)!==out)return;old.classList.remove('active','motion','depart88');switches88.delete(old);out.cancel()};
 enter.onfinish=()=>{if(switches88.get(next)!==enter){return}switches88.delete(next);enter.cancel()}
}

const say11=document.querySelector('#say11'), ball11=say11.querySelector('.voice11'),vid11=movie87.cloneNode();
vid11.muted=true;vid11.playsInline=true;vid11.loop=true;ball11.append(vid11);
const talk11=new Audio('assets/c449390f8738a78500bf.mp3'),levels11=[0.0,0.0,0.165,0.61,1,1,1,1,0.977,0.725,0.533,0.369,0.271,0.203,0.147,0.114,0.084,0.061,0.048,0.041,0.026,0.017,0.014,0.01,0.007,0.003,0.0,0.0,0.001,0.003,0.005,0.003,0.066,0.628,0.5,0.458,0.45,0.641,1,0.956,0.787,0.458,0.567,0.865,0.903,0.461,0.22,0.252,0.89,0.919,0.583,0.261,0.337,0.876,0.622,0.921,0.426,0.02,0.211,0.389,0.597,0.711,0.714,0.464,0.372,0.368,0.411,0.7,0.589,0.705,0.983,0.567,0.055,0.217,1,0.667,0.697,0.605,0.091,0.007,0.012,0.522,0.589,1,0.888,0.216,0.166,0.4,0.072,0.731,0.781,0.43,0.197,0.509,1,0.394,0.593,1,1,0.454,0.032,0.243,0.45,0.585,0.497,0.453,0.505,0.457,0.744,0.703,0.463,0.326,0.227,0.083,0.279,0.693,0.986,0.806,0.648,0.487,0.463,0.894,1,0.797,0.05,0.159,0.865,0.349,0.446,0.38,0.279,0.163,0.105,0.025,0.007,0.003,0.007,0.013,0.013,0.013,0.012,0.011,0.011,0.008,0.003,0.003,0.002,0.004,0.004,0.003,0.003,0.004,0.014,0.003,0.003,0.004,0.005,0.024,0.581,0.827,1,1,0.861,1,0.605,0.421,0.643,1,0.433,0.04,0.008,0.612,0.872,0.252,1,0.71,0.26,0.014,0.641,0.967,0.944,0.852,0.413,0.081,0.829,0.675,0.488,0.488,0.682,0.143,0.581,1,0.758,0.199,0.867,0.975,0.715,0.166,0.056,0.584,1,1,1,0.964,0.265,0.156,0.151,0.26,0.468,0.622,0.469,0.221,0.091,0.073,0.038,0.007,0.003,0.003,0.003,0.002,0.001,0.001,0.001,0.001,0.0,0.0,0.001,0.049,0.24,0.336,0.628,0.472,0.353,0.263,0.195,0.149,0.113,0.086,0.057,0.027,0.007];
let raf11;
function frame11(){if(talk11.paused)return;ball11.style.setProperty('--amp',levels11[Math.floor(talk11.currentTime*30)]||0);say11.style.setProperty('--level',ball11.style.getPropertyValue('--amp'));raf11=requestAnimationFrame(frame11)}
function reset11(){cancelAnimationFrame(raf11);say11.setAttribute('aria-pressed','false');say11.setAttribute('aria-label','Воспроизвести реплику');ball11.style.removeProperty('--amp')}
function stop11(){talk11.pause();talk11.currentTime=0;reset11()}
talk11.onended=reset11;talk11.onpause=reset11;
talk11.onplaying=()=>{cancelAnimationFrame(raf11);say11.setAttribute('aria-pressed','true');say11.setAttribute('aria-label','Остановить озвучку');frame11()};
say11.onclick=()=>{off12.pause();if(!talk11.paused){end12(talk11,stop11);return}talk11.currentTime=0;talk11.play().catch(e=>{if(e.name!=='AbortError')toast('Не удалось воспроизвести запись.')})};
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop11()});
for(const [num,breaks] of Object.entries({
 7:['незначительный','для выпуска'],
 11:['обновление','тебе'],
 12:['когда','которые'],
 14:['ничего','Это уже'],
 21:['достаточно','в системные']
})){
 const d=slides[num-1].querySelector('.description');
 d.classList.add('copy19');
 const units=[...d.querySelectorAll('.reveal-unit')];
 units.forEach((word,i)=>{
  const tail=units.slice(i).map(x=>x.textContent).join(' ').replaceAll('\u00a0',' ');
  if(breaks.some(x=>tail.startsWith(x))){
    const br=document.createElement('br');br.className='mobile19';word.before(br)
  }
  if(num==='7')word.classList.toggle('bold88',/^(Для|человека|основание|для|выпуска|новой|версии)/.test(word.textContent))
 })
}
tidyText(document.body);go((()=>{const m=location.hash.match(/^#screen-(\d{1,2})$/);const n=m?Number(m[1]):1;return n>=1&&n<=22?n-1:0})(),true);document.documentElement.classList.remove('pre88');
