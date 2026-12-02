jQuery(function () {
    initBannerAlertSection();
    initLightbox();
    initHiddenMenu();
    initLightboxPortfolio();
    initSameHeight();
    initTeamSlider();
    initNewsTicker();
    initPortfolioMobileSlider();
    initTabMobileSlider();
    initMuteVideo();
    initMasonry();
    initModal();
    initLightboxEvent();
    //initTeamFilter();
    initPortfolioFilter();
    initPartnersViewAll();
    initFilterSummary();
    //initFilterSlider();
    //initPortfolioViewAll();
    initForm();
    initFilterablePortfolioSlider();
    initFullWidthSliderMenu();
    //initLightboxPerson();
    //initFileUpload();
    //initParallax();
    initStatSup();
    //initParallaxSection();
    initAnnouncementModal();
    //initAnnouncementHide();
    //initTakeLSEPchar();
    initPartnerLogo();


    initAudioPlayer();
    initMatchHeight();
    initThumbnailPlaybutton();
    onFetchPodcasts();
    initReRunScript();

    initTimelineDescription();
    initTopBottomBGClass();
});



jQuery(window).load(function () {
    initMeetTheTeamFilter();
    setTimeout(initSmoothScrollPage(), 3000);
    setTimeout(initFilterablePortfolioSameHeight(), 4000);
    initHomepageSliderControls();
});


//======================================================================
// Re-run Scripts everytime
//======================================================================
setInterval(function () {
    initBannerAlertSection();
}, 0);


//======================================================================
// Re-run functions on window resize
//======================================================================
function initReRunScript() {
    var $window = jQuery(window);

    $window.resize(function () {
        initBannerAlertSection();
    });
}


//-----------------------------------------------------
// MatchHeight
//-----------------------------------------------------
function initMatchHeight() {
    var $opt1 = {
        byRow: false,
        property: 'height',
        target: null,
        remove: false
    };

    var $opt2 = {
        byRow: true,
        property: 'height',
        target: null,
        remove: false
    };
    var $opt3 = {
        byRow: false,
        property: 'height',
        target: null,
        remove: false
    };

    jQuery('.our-episodes-section .our-episodes-items .our-episodes-row .our-episodes-col').matchHeight($opt2);
    jQuery('.homepage-slider-control-blurbs .blurb-row .et_pb_module_header').matchHeight($opt2);
    //jQuery('.timeline-section .timeline-container .ctl-wrapper .ctl-vertical-wrapper.ctl-compact-wrapper .ctl-story').matchHeight($opt3);
}

function initParallaxSection() {
    jQuery(".parallax-triangle-holder-left").paroller({
        factor: '0.5',
        type: 'background',
        direction: 'vertical'
    });
}

function initSidenavHeight() {
    jQuery(document).ready(function () {
        function setHeight() {
            windowHeight = jQuery(window).innerHeight();
            jQuery('.sidenav-wrap').css('min-height', windowHeight);
        };
        setHeight();

        jQuery(window).resize(function () {
            setHeight();
        });
    });
}

function initFileUpload() {
    jQuery('.inner-page-contact-section .upload-business-plan label').after('<p class="file-upload-label">No file chosen</p>');

    jQuery('#input_1_8').change(function () {
        var uplaod_label = jQuery('#input_1_8').val();

        if (uplaod_label == "") {
            jQuery('.file-upload-label').text("No file chosen");
        } else {
            var res = uplaod_label.slice(12);
            jQuery('.file-upload-label').text(res);
        }


    });
}

function initForm() {
    jcf.replaceAll();
}

function initThumbnailPlaybutton() {
    jQuery(document).on('click', '.our-episodes-body .featured-image, .featured-episode-item .featured-image', function () {
        if (jQuery(this).hasClass("play")) {
            jQuery(this).siblings('.featured-details').find('.pcast-player-controls button.pcast-play:not(.pcast-mute)').click();
        } else {
            jQuery(this).siblings('.featured-details').find('.pcast-player-controls button.pcast-pause:not(.pcast-mute)').click();
        }
    });
}


function initAudioPlayer() {
    jQuery('.our-episodes-col, .featured-episode-item, .single-post .category-podcast').each(function () {

        var pcastPlayers = jQuery(this).find('.pcast-player');
        var speeds = [1, 1.5, 2, 2.5, 3, 0.5]

        for (i = 0; i < pcastPlayers.length; i++) {
            var player = pcastPlayers[i];
            var audio = player.querySelector('audio');
            var play = player.querySelector('.pcast-play');
            var pause = player.querySelector('.pcast-pause');
            //var rewind = player.querySelector('.pcast-rewind');
            var progress = player.querySelector('.pcast-progress');
            // var speed = player.querySelector('.pcast-speed');
            var mute = player.querySelector('.pcast-mute');
            var currentTime = player.querySelector('.pcast-currenttime');
            var duration = player.querySelector('.pcast-duration');

            var currentSpeedIdx = 0;

            // pause.style.display = 'none';

            var toHHMMSS = function (totalsecs) {
                var sec_num = parseInt(totalsecs, 10); // don't forget the second param
                var hours = Math.floor(sec_num / 3600);
                var minutes = Math.floor((sec_num - (hours * 3600)) / 60);
                var seconds = sec_num - (hours * 3600) - (minutes * 60);

                if (hours < 10) {
                    hours = "0" + hours;
                }
                if (minutes < 10) {
                    minutes = "0" + minutes;
                }
                if (seconds < 10) {
                    seconds = "0" + seconds;
                }

                //with hours
                // var time = hours+':'+minutes+':'+seconds;
                var time = minutes + ':' + seconds;
                return time;
            }

            audio.addEventListener('loadedmetadata', function () {
                progress.setAttribute('max', Math.floor(audio.duration));
                duration.textContent = toHHMMSS(audio.duration);
            });

            audio.addEventListener('timeupdate', function () {
                progress.setAttribute('value', audio.currentTime);
                currentTime.textContent = toHHMMSS(audio.currentTime);
            });

            play.addEventListener('click', function () {
                jQuery('.featured-episode-item .featured-image').addClass('play');
                jQuery('.pcast-player-controls.playing button:not([style="display: none;"]):not(.pcast-mute)').click();

                jQuery(play).parent().addClass("playing");
                jQuery(play).parents(".our-episodes-body, .featured-episode-item").find(".featured-image").removeClass("play");

                this.style.display = 'none';
                pause.style.display = 'inline-block';
                pause.focus();
                audio.play();
            }, false);

            pause.addEventListener('click', function () {
                jQuery(play).parent().removeClass("playing");
                jQuery(play).parents(".our-episodes-body, .featured-episode-item").find(".featured-image").addClass("play");

                this.style.display = 'none';
                play.style.display = 'inline-block';
                play.focus();
                audio.pause();

            }, false);

            progress.addEventListener('click', function (e) {
                audio.currentTime = Math.floor(audio.duration) * (e.offsetX / e.target.offsetWidth);
            }, false);

            mute.addEventListener('click', function () {
                if (audio.muted) {
                    audio.muted = false;
                    this.querySelector('.fa').classList.remove('fa-volume-mute');
                    this.querySelector('.fa').classList.add('fa-volume-up');
                } else {
                    audio.muted = true;
                    this.querySelector('.fa').classList.remove('fa-volume-up');
                    this.querySelector('.fa').classList.add('fa-volume-mute');
                }
            }, false);
        }

    });
};

function initMeetTheTeamFilter() {
    if (jQuery('body').hasClass('archive')) {
        var $grid = jQuery('.person-row').isotope({
            // options
            itemSelector: '.person-item-wrap',
            layoutMode: 'fitRows',
        });

        jQuery('.filter-div').on('click', function () {
            jQuery('.post-type-archive-person .filter-div.clear .filter-text').addClass('darkgray');

            var filterValue = jQuery(this).attr('data-filter');
            $grid.isotope({
                filter: filterValue
            });

            jQuery('#content-area').attr('data-filtervalue', filterValue);
            if (jQuery(this).hasClass('clear')) {
                jQuery('#content-area').removeClass('controlled');
            } else {
                jQuery('#content-area').addClass('controlled');
            }

        });

        jQuery('.filter-holder').each(function (i, buttonGroup) {
            var $buttonGroup = jQuery(buttonGroup);
            $buttonGroup.on('click', '.filter-div', function () {
                $buttonGroup.find('.is-checked').removeClass('is-checked');
                jQuery(this).addClass('is-checked');

                if (jQuery(this).hasClass('is-checked')) {

                    if (jQuery(this).hasClass('clear')) {
                        jQuery('.clear .filter-text').css('color', 'lightgray');
                    } else {
                        jQuery('.clear .filter-text').css('color', '#2a2d31');
                    }
                }
            });


        });
    }
}

function initFullWidthSliderMenu() {

    jQuery('.project-popup-content-tbl-cell a').on('click', function () {
        jQuery('.mfp-bg').addClass('mfp-bg-fullwidth');
    });
    jQuery('.project-popup-content .mfp-close').on('click', function () {
        jQuery('.mfp-bg').removeClass('mfp-bg-fullwidth');
    });

}

function initFilterSummary() {

    var $filtered = jQuery('.is-checked .filter-text').text();

    jQuery('.portfolio-filter-div').click(function () {
        // jQuery('.filter-industry-item').text($filtered);
    });
}

function initPortfolioFilter() {
    var $portfolio_grid = jQuery('.portfolio-row').isotope({
        itemSelector: '.portfolio-item-wrap',
        layoutMode: 'fitRows',
    });

    jQuery('#industry-click').on('click', function () {
        jQuery('#mySidenav-industry').css('display', 'block');
        jQuery('#mySidenav').css('display', 'none');
        jQuery('.side-nav-wrapper').css('display', 'block');
    });

    jQuery('#sector-click').on('click', function () {
        jQuery('#mySidenav').css('display', 'block');
        jQuery('#mySidenav-industry').css('display', 'none');
        jQuery('.side-nav-wrapper').css('display', 'block');
    });

    jQuery('#remove-industry-filter').on('click', function () {
        jQuery('.filter-industry-item').html('All');
        jQuery('.is-checked').each(function () {
            if (jQuery(this).attr('data-filtertype') == 'industry') {
                jQuery(this).removeClass('is-checked');
            }
        });
        jQuery('.remove-chamber').addClass('is-checked');

        jQuery('.portfolio-item-wrap').each(function () {
            jQuery(this).removeClass('filtered');
        });

        var filterValuesSector = [];

        jQuery('.portfolio-filter-div').each(function () {
            switch (jQuery(this).attr('data-filtertype')) {
                case 'sector':
                    if (jQuery(this).hasClass('is-checked')) filterValuesSector.push(jQuery(this).attr('data-filter').replace('.', ''));
                    break;
            }

        });

        if (filterValuesSector.length == 0) {
            jQuery('.portfolio-item-wrap').each(function () {

                jQuery(this).addClass('filtered');

            });
        } else {

            jQuery('.portfolio-item-wrap').each(function () {

                for (var r = 0; r < filterValuesSector.length; r++) {

                    if (jQuery(this).hasClass(filterValuesSector[r])) {

                        jQuery(this).addClass('filtered');

                    }

                }

            });
        }

        $portfolio_grid.isotope({
            filter: '.filtered'
        });
    });

    jQuery('#remove-sector-filter').on('click', function () {
        jQuery('.filter-sector-item').html('All Sector');
        jQuery('.is-checked').each(function () {
            if (jQuery(this).attr('data-filtertype') == 'sector') {
                jQuery(this).removeClass('is-checked');
            }
        });
        jQuery('.remove-chamber').addClass('is-checked');

        jQuery('.portfolio-item-wrap').each(function () {
            jQuery(this).removeClass('filtered');
        });

        var filterValuesIndustry = [];

        jQuery('.portfolio-filter-div').each(function () {
            switch (jQuery(this).attr('data-filtertype')) {
                case 'industry':
                    if (jQuery(this).hasClass('is-checked')) filterValuesIndustry.push(jQuery(this).attr('data-filter').replace('.', ''));
                    break;
            }

        });

        if (filterValuesIndustry.length == 0) {
            jQuery('.portfolio-item-wrap').each(function () {

                jQuery(this).addClass('filtered');

            });
        } else {

            jQuery('.portfolio-item-wrap').each(function () {

                for (var r = 0; r < filterValuesIndustry.length; r++) {

                    if (jQuery(this).hasClass(filterValuesIndustry[r])) {

                        jQuery(this).addClass('filtered');

                    }

                }

            });
        }

        $portfolio_grid.isotope({
            filter: '.filtered'
        });

    });

    jQuery('span.filter-industry-item').text('All');

    jQuery('.remove-chamber').on('click', function () {
        jQuery(this).hide();
    });

    if (jQuery('span.filter-industry-item').text() == 'All') {
        jQuery('.remove-chamber').addClass('notchecked');
    } else {
        jQuery('.remove-chamber').addClass('moving');
        jQuery('span.filter-industry-item').text('Not All');
    }

    jQuery('.submit-button-portfolio').on('click', function () {
        jQuery('.side-nav-wrapper').css('display', 'none');
        jQuery('.filter-industry-item').html('');

        jQuery('#' + jQuery(this).data('entry')).css('display', 'none');

        jQuery('.portfolio-item-wrap').each(function () {
            jQuery(this).removeClass('filtered');
        });

        var filterValuesIndustry = [];
        var filterValuesIndustryName = [];
        var filterValuesSector = [];
        var filterValuesSectorName = [];

        jQuery('.portfolio-filter-div').each(function () {
            switch (jQuery(this).attr('data-filtertype')) {
                case 'industry':
                    if (jQuery(this).hasClass('is-checked')) {
                        filterValuesIndustry.push(jQuery(this).attr('data-filter').replace('.', ''));
                        filterValuesIndustryName.push(jQuery(this).attr('data-filtername'));
                    }
                    break;
                case 'sector':
                    if (jQuery(this).hasClass('is-checked')) {
                        filterValuesSector.push(jQuery(this).attr('data-filter').replace('.', ''));
                        filterValuesSectorName.push(jQuery(this).attr('data-filtername'));
                    }
                    break;
            }

        });

        console.log(filterValuesSectorName);

        jQuery('.portfolio-item-wrap').each(function () {

            if (filterValuesIndustry.length == 0 && filterValuesSector.length == 0) {

                jQuery(this).addClass('filtered');

                jQuery('.filter-industry-item').html('All');

                jQuery('.filter-sector-item').html('All Sector');

            } else if (filterValuesIndustry.length == 0) {

                jQuery('.filter-industry-item').html('All');

                for (var r = 0; r < filterValuesSector.length; r++) {

                    if (jQuery(this).hasClass(filterValuesSector[r])) {

                        jQuery(this).addClass('filtered');

                    }

                }

                if (filterValuesSector.length == 2) {
                    jQuery('.filter-sector-item').html(filterValuesSectorName[0] + ' and ' + (filterValuesSector.length - 1) + ' other Sector');
                } else if (filterValuesSector.length > 1) {
                    jQuery('.filter-sector-item').html(filterValuesSectorName[0] + ' and ' + (filterValuesSector.length - 1) + ' other Sectors');
                } else {
                    jQuery('.filter-sector-item').html(filterValuesSectorName[0] + ' Sector');
                }

                jQuery('#remove-sector-filter').show();

            } else {
                if (filterValuesIndustry.length == 2) {
                    jQuery('.filter-industry-item').html(filterValuesIndustryName[0] + ' and ' + (filterValuesIndustry.length - 1) + ' other');
                } else if (filterValuesIndustry.length > 1) {
                    jQuery('.filter-industry-item').html(filterValuesIndustryName[0] + ' and ' + (filterValuesIndustry.length - 1) + ' others');
                } else {
                    jQuery('.filter-industry-item').html(filterValuesIndustryName[0]);
                }

                jQuery('#remove-industry-filter').show();
            }

            for (var j = 0; j < filterValuesIndustry.length; j++) {

                longline = 1;


                if (filterValuesSector.length == 0) {

                    if (jQuery(this).hasClass(filterValuesIndustry[j])) {

                        jQuery(this).addClass('filtered');

                    }

                } else {

                    if (filterValuesSector.length == 2) {
                        jQuery('.filter-sector-item').html(filterValuesSectorName[0] + ' and ' + (filterValuesSector.length - 1) + ' other Sector');
                    } else if (filterValuesSector.length > 1) {
                        jQuery('.filter-sector-item').html(filterValuesSectorName[0] + ' and ' + (filterValuesSector.length - 1) + ' other Sectors');
                    } else {
                        jQuery('.filter-sector-item').html(filterValuesSectorName[0] + ' Sector');
                    }

                    jQuery('#remove-sector-filter').show();

                }

                for (var r = 0; r < filterValuesSector.length; r++) {

                    if (jQuery(this).hasClass(filterValuesIndustry[j]) && jQuery(this).hasClass(filterValuesSector[r])) {

                        jQuery(this).addClass('filtered');

                    }

                }

            }

        });

        $portfolio_grid.isotope({
            filter: '.filtered'
        });
    });

    jQuery('.portfolio-filter-holder').each(function (i, buttonGroup) {
        var $buttonGroup = jQuery(buttonGroup);
        $buttonGroup.on('click', '.portfolio-filter-div', function () {
            // 10-11-2017 old start
            // $buttonGroup.find('.is-checked').removeClass('is-checked');
            // jQuery( this ).addClass('is-checked');
            // 10-11-2017 old end

            // 10-11-2017 new start

            jQuery('.portfolio-item-wrap').each(function () {
                jQuery(this).removeClass('filtered');
            });

            if (jQuery(this).attr('data-filter') == "*") {

                $buttonGroup.find('.is-checked').removeClass('is-checked');
                jQuery(this).addClass('is-checked');

            } else {

                $buttonGroup.find("[data-filter='*']").removeClass('is-checked');
                jQuery(this).toggleClass('is-checked');

            }
            // 10-11-2017 new end
        });
    });

    $portfolio_grid.isotope('reloadItems');

    /* If window have hash */
    if (jQuery('body').hasClass('post-type-archive-project') && window.location.hash) {
        var hash = window.location.hash,
            target = hash.replace('#', '.');

        jQuery('.portfolio-filter-div[data-filter="' + target + '"]').click();
    }
}

function closeNav() {
    jQuery('#mySidenav').css('display', 'none');
    jQuery('.side-nav-wrapper').css('display', 'none');
}

function closeNav_industry() {
    jQuery('#mySidenav-industry').css('display', 'none');
    jQuery('.side-nav-wrapper').css('display', 'none');
}

function initPortfolioViewAll() {
    if (typeof custom_child_script_object === 'undefined') {
        return;
    }

    if (jQuery('.portfolio-page').length) {
        var $result_container = jQuery('.portiolio-content');

        /*jQuery('.portfolio-page .view-all-btn').on('inview', function(event, isInView) {
           //  if (isInView) {*/
        jQuery(".portfolio-page .view-all-btn").click(function (e) {

            var $paged_num_hidden = jQuery('input[name="post_per_page"]'),
                $paged_num = parseInt($paged_num_hidden.val());

            var $project_category_array = [];

            var $project_category, $project_category_strip;
            jQuery(".portfolio-filter-holder .portfolio-filter-div").each(function () {
                if (jQuery(this).hasClass("is-checked")) {
                    $project_category = jQuery(this).data('filter');
                    $project_category_strip = $project_category.replace('.', '');
                    $project_category_array.push($project_category_strip);
                    console.log($project_category_strip);
                }
            });

            $project_category = $project_category_array.toString();

            jQuery.ajax({
                url: custom_child_script_object.ajaxurl,
                type: 'POST',
                data: {
                    'action': 'portfolio_view_all',
                    'paged_num': $paged_num,
                    'project_category': $project_category
                },
                beforeSend: function () {
                    jQuery(".loader").css('display', 'block');
                },

                success: function (response) {
                    var $portfolio_grid = jQuery('.portfolio-row').isotope({
                        itemSelector: '.portfolio-item-wrap',
                        layoutMode: 'fitRows',
                    });

                    jQuery(".loader").css('display', 'none');
                    //check if an error is sent
                    if (response.success == false) {

                        $result_container.append(response.data);
                        jQuery('.portfolio-page .view-all-btn').remove();

                        //append the success result
                    } else {
                        $portfolio_grid.isotope('destroy');
                        $result_container.append(response);
                        var $portfolio_grid = jQuery('.portfolio-row').isotope({
                            itemSelector: '.portfolio-item-wrap',
                            layoutMode: 'fitRows',
                        });

                        jQuery(".portfolio-filter-holder .portfolio-filter-div").each(function () {
                            if (jQuery(this).hasClass("is-checked")) {
                                var filterValue = jQuery(this).attr('data-filter');
                                $portfolio_grid.isotope({
                                    filter: filterValue
                                });
                                $portfolio_grid.isotope('reloadItems');
                            }

                        });
                    }


                }
            });


            var $paged_num_new = parseInt($paged_num) + 1;

            $paged_num_hidden.val($paged_num_new);
            /* }*/

            e.preventDefault();
        });
    }
}

function initPartnersViewAll() {


    if (typeof custom_child_script_object === 'undefined') {
        return;
    }

    if (jQuery('#partner-list-wrap').length) {

        var $result_container = jQuery('#partner-list');

        jQuery('#partner-list-wrap .view-all-btn').on('inview', function (event, isInView) {

            if (isInView) {


                var $paged_num_hidden = jQuery('input[name="post_per_page"]'),
                    $paged_num = parseInt($paged_num_hidden.val());

                //jQuery.result_container.find('.no-results-found').remove();

                jQuery.ajax({
                    url: custom_child_script_object.ajaxurl,
                    type: 'POST',
                    data: {
                        'action': 'update_partner_items',
                        'paged_num': $paged_num
                    },
                    beforeSend: function () {
                        jQuery(".loader").css('display', 'block');
                    },

                    success: function (response) {
                        jQuery(".loader").css('display', 'none');
                        //check if an error is sent
                        if (response.success == false) {

                            $result_container.append(response.data);
                            jQuery('#partner-list-wrap .view-all-btn').remove();

                            //append the success result
                        } else {
                            $result_container.append(response);
                        }
                    }
                });


                var $paged_num_new = parseInt($paged_num) + 1;

                $paged_num_hidden.val($paged_num_new);

            }

        });
    }

}

function initModal() {
    jQuery('.other-page-cta .et_pb_module .et_pb_button').magnificPopup({
        type: 'inline',
        mainClass: 'mfp-career-modal'
    });

    jQuery('.case-study-tab .announcement-link').magnificPopup({
        type: 'inline',
        mainClass: 'mfp-announcement-modal'
    });


}

function initAnnouncementHide() {

    jQuery(document.body).on('click', '#announcement-modal .project-fake-close-btn', function (e) {
        jQuery('.mfp-announcement-modal .mfp-close').click();
        Cookies.set('sitewide_modal', 'disabled');
    });
}

function initAnnouncementModal() {

    if (!Cookies.get('sitewide_modal') && jQuery('#announcement-modal').length != 0) { //length check if announcement is visible.. if it's not, then it's disabled
        jQuery(window).load(function () {

            jQuery.magnificPopup.open({
                items: {
                    src: '#announcement-modal'
                },
                type: 'inline',
                mainClass: 'mfp-announcement-modal',
                callbacks: {
                    close: function () {
                        Cookies.set('sitewide_modal', 'enabled');
                    }
                }


            }, 0);
        });
    }


    jQuery('.announcement-slider').slick({
        infinite: false,
        slidesToShow: 1,
        slidesToScroll: 1,
        dots: false,
        arrows: false,
        draggable: false,
        swipe: false
    });

    if (jQuery('.announcement-item:first-child').hasClass('slick-current')) {
        jQuery('#announcement-modal .arrow-popup-fake .arrow-prev-fake').hide();
    } else if (jQuery('.announcement-item:last-child').hasClass('slick-current')) {
        jQuery('#announcement-modal .arrow-popup-fake .arrow-next-fake').hide();
    }

    jQuery('#announcement-modal .arrow-popup-fake .arrow-next-fake').click(function () {
        jQuery('.announcement-slider').slick('slickNext');

        jQuery('#announcement-modal .arrow-popup-fake .arrow-next-fake').show();
        jQuery('#announcement-modal .arrow-popup-fake .arrow-prev-fake').show();

        if (jQuery('.announcement-item:first-child').hasClass('slick-current')) {
            jQuery('#announcement-modal .arrow-popup-fake .arrow-prev-fake').hide();
        } else if (jQuery('.announcement-item:last-child').hasClass('slick-current')) {
            jQuery('#announcement-modal .arrow-popup-fake .arrow-next-fake').hide();
        }
    });

    jQuery('#announcement-modal .arrow-popup-fake .arrow-prev-fake').click(function () {
        jQuery('.announcement-slider').slick('slickPrev');

        jQuery('#announcement-modal .arrow-popup-fake .arrow-next-fake').show();
        jQuery('#announcement-modal .arrow-popup-fake .arrow-prev-fake').show();

        if (jQuery('.announcement-item:first-child').hasClass('slick-current')) {
            jQuery('#announcement-modal .arrow-popup-fake .arrow-prev-fake').hide();
        } else if (jQuery('.announcement-item:last-child').hasClass('slick-current')) {
            jQuery('#announcement-modal .arrow-popup-fake .arrow-next-fake').hide();
        }
    });
}

function initMasonry() {
    jQuery('.image-grid-masonry').imagesLoaded(function () {
        jQuery('.image-grid-masonry').packery({
            itemSelector: '.masonry-item'
        });
    });
}

function initSmoothScrollPage() {
    var $target_hash = window.location.hash,
        $body = jQuery('body');
    if ($target_hash) {
        var $target = jQuery($target_hash);
        var $window_width = jQuery(window).width();
        var $top_section = false;
        var speed = 'slow';
        if (jQuery('body').hasClass('et_fixed_nav') && $window_width > 980) {
            $menu_offset = jQuery('#top-header').outerHeight() + jQuery('#main-header').outerHeight() - 10;
        } else {
            $menu_offset = -1;
        }

        if (jQuery('#wpadminbar').length && $window_width > 600) {
            $menu_offset += jQuery('#wpadminbar').outerHeight();
        }

        if (jQuery('body').hasClass('et_fixed_nav') && $window_width < 980) {
            $menu_offset -= 30;
        }


        //fix sidenav scroll to top
        if ($top_section) {
            $scroll_position = 0;
        } else {
            if (jQuery($target).length) {
                $scroll_position = $target.offset().top - $menu_offset;
            }
        }

        // set swing (animate's scrollTop default) as default value
        if (typeof easing === 'undefined') {
            easing = 'swing';
        }

        if (jQuery($target).length) {
            jQuery('html, body').animate({
                scrollTop: $scroll_position
            }, speed, easing);
        }
    }
}


function initLightbox() {
    //hidden menu
    jQuery('.desktop-toggle > a').magnificPopup({
        mainClass: 'mfp-slide-right mfp-hidden-menu',
        type: 'inline',
        preloader: false,
        focus: '#name',
        alignTop: true,
        closeOnContentClick: false,
        removalDelay: 500,
        closeOnBgClick: true,
        // When element is focused, some mobile browsers in some cases zoom in
        // It looks not nice, so we disable it:
        callbacks: {
            beforeOpen: function () {

                if (jQuery(window).width() < 700) {
                    this.st.focus = false;
                } else {
                    this.st.focus = '#name';
                }

            },
            open: function () {
                var $mp = jQuery.magnificPopup.instance,
                    $t = jQuery($mp.currItem.el[0]),
                    $main_header_val = jQuery('#main-header').outerHeight(),
                    $admin_val = jQuery('#wpadminbar').outerHeight(),
                    $top_val = $main_header_val + $admin_val,
                    $top_str = ($top_val - 40) + 'px';

                //jQuery('.mfp-wrap.mfp-hidden-menu').css('top', $top_str);
                jQuery('#main-header').addClass('header-hidden-menu-active');
                $t.addClass('hide-link');
                $t.after('<a href="#" class="hidden-menu-active"></a>');
            },
            close: function () {
                var $mp = jQuery.magnificPopup.instance,
                    $t = jQuery($mp.currItem.el[0]);
                jQuery('#main-header').removeClass('header-hidden-menu-active');

                $t.removeClass('hide-link');
                $t.closest('.desktop-toggle').find('.hidden-menu-active').remove();
            }

        }
    });
}

function initHiddenMenu() {
    jQuery('.header-hidden-toggle-menu .menu > li.menu-item-has-children > a').click(function () {
        var $this = jQuery(this),
            $menu_item = $this.closest('.menu-item-has-children');

        $menu_item.toggleClass('open-sub-menu');

        if ($menu_item.hasClass('open-sub-menu')) {
            $this.siblings('.sub-menu').slideDown("slow");
        } else {
            $this.siblings('.sub-menu').slideUp("slow");
        }

    });
}

function initLightboxPerson() {
    //person popups
    var groups = {};

    jQuery('.team-popup-trigger').each(function () {
        var id = jQuery(this).attr('data-people_group');
        if (!groups[id]) {
            groups[id] = [];
        }

        groups[id].push(this);
    });

    jQuery.each(groups, function () {
        jQuery(this).magnificPopup({
            type: 'ajax',
            mainClass: 'mfp-slide-right mfp-person-popup',
            closeOnContentClick: false,
            gallery: {
                enabled: true
            },
            removalDelay: 500,
            fixedContentPos: true,
            callbacks: {
                change: function () {
                    var mfp = jQuery.magnificPopup.instance,
                        container = jQuery(mfp.container),
                        $current_item = jQuery(mfp.currItem.el[0]),
                        $current_item_id = $current_item.attr('data-member-id');

                    if (jQuery('#content-area').hasClass('controlled')) {

                        switch (jQuery('#content-area').attr('data-filtervalue')) {
                            case ".management-team":
                                if (mfp.index == 3) container.addClass('mfp-last');
                                else container.removeClass('mfp-last');
                                if (mfp.index == 0) container.addClass('mfp-first');
                                else container.removeClass('mfp-first');
                                break;
                            case ".executive-management":
                                if (mfp.index == 8) container.addClass('mfp-last');
                                else container.removeClass('mfp-last');
                                if (mfp.index == 4) container.addClass('mfp-first');
                                else container.removeClass('mfp-first');
                                break;
                            case ".the-hercules-team":
                                if (mfp.index == 13) container.addClass('mfp-last');
                                else container.removeClass('mfp-last');
                                if (mfp.index == 1) container.addClass('mfp-first');
                                else container.removeClass('mfp-first');
                                break;
                            case ".life-sciences":
                                if (mfp.index == 19) container.addClass('mfp-last');
                                else container.removeClass('mfp-last');
                                if (mfp.index == 11) container.addClass('mfp-first');
                                else container.removeClass('mfp-first');
                                break;
                            case ".sustainable-renewable":
                                if (mfp.index == 22) container.addClass('mfp-last');
                                else container.removeClass('mfp-last');
                                if (mfp.index == 20) container.addClass('mfp-first');
                                else container.removeClass('mfp-first');
                                break;
                            case ".technology":
                                if (mfp.index == 30) container.addClass('mfp-last');
                                else container.removeClass('mfp-last');
                                if (mfp.index == 9) container.addClass('mfp-first');
                                else container.removeClass('mfp-first');
                                break;
                            default:
                                if (mfp.index >= mfp.items.length - 1) container.addClass('mfp-last');
                                else container.removeClass('mfp-last');
                                if (mfp.index == 0) container.addClass('mfp-first');
                                else container.removeClass('mfp-first');
                        }
                    } else {
                        if (mfp.index >= mfp.items.length - 1) container.addClass('mfp-last');
                        else container.removeClass('mfp-last');
                        if (mfp.index == 0) container.addClass('mfp-first');
                        else container.removeClass('mfp-first');
                    }

                    container.attr("data-index", mfp.index);

                    setTimeout(function () {
                        var $target = jQuery($current_item_id);

                        if ($target.length) {

                            if (/Android|webOS|iPhone|iPad|iPod|BlackBerry/i.test(navigator.userAgent)) {
                                et_pb_smooth_scroll($target, false, 800);
                            } else {
                                jQuery('.mfp-wrap.mfp-person-popup').animate({
                                    scrollTop: 0
                                }, 800, 'swing');
                            }
                        } else {
                            console.log('dont exist');
                        }
                    }, 500);

                }
            }


        });


    });

    jQuery(document.body).on('click', '.person-popup-content-row .person-fake-close-btn', function (e) {
        jQuery('.mfp-wrap.mfp-person-popup .mfp-close').click();
        e.preventDefault();
    });

    jQuery(document.body).on('click', '.mfp-wrap.mfp-person-popup .arrow-popup-fake .arrow-prev-fake', function (e) {
        jQuery('.mfp-wrap.mfp-person-popup .mfp-arrow-left').click();
        e.preventDefault();
    });

    jQuery(document.body).on('click', '.mfp-wrap.mfp-person-popup .arrow-popup-fake .arrow-next-fake', function (e) {
        jQuery('.mfp-wrap.mfp-person-popup .mfp-arrow-right').click();
        e.preventDefault();
    });

    jQuery('.team-popup-trigger').click(function () {
        jQuery('html').css('overflow', 'hidden');
    });

    jQuery('.person-fake-close-btn').click(function () {
        jQuery('html').css('overflow', 'auto');
    });

}

function initLightboxPortfolio() {

    jQuery('.project-row .project-item-wrap .project-item .project-item-image').matchHeight({
        byRow: true,
        property: 'height',
        target: null,
        remove: false
    });

    jQuery('body').magnificPopup({
        delegate: '.portfolio-item-wrap h3 a',
        mainClass: 'mfp-fade mfp-project-popup',
        type: 'ajax',
        preloader: false,
        focus: '#name',
        closeOnContentClick: false
    });

    //featured portfolio popup
    jQuery('.project-popup-trigger').magnificPopup({
        mainClass: 'mfp-fade mfp-project-popup',
        type: 'inline',
        preloader: false,
        focus: '#name',
        closeOnContentClick: false
    });

    jQuery(document.body).on('click', '.project-popup-content-wrap .project-fake-close-btn', function (e) {
        jQuery('.mfp-wrap.mfp-project-popup .mfp-close').click();
        e.preventDefault();
    });


    jQuery(document.body).on('click', '#announcement-modal .project-fake-close-btn', function (e) {
        jQuery('.mfp-announcement-modal .mfp-close').click();
        e.preventDefault();
    });

    jQuery('.mfp-announcement-modal .mfp-close').on('click', function () {
        jQuery('.mfp-announcement-modal .mfp-close').trigger('click');
    });

}

function initLightboxEvent() {


    //event popup
    jQuery('.event-popup-trigger').magnificPopup({
        mainClass: 'mfp-fade mfp-event-popup',
        type: 'inline',
        preloader: false,
        focus: '#name',
        closeOnContentClick: false
    });


}
// Meet the Team - Filter
function initTeamFilter() {
    jQuery(function () {
        var catarray = ['cc-life-sciences', 'cc-sustainable-renewable', 'cc-technology', 'cc-middle-market', 'cc-management-team', 'cc-tech-team', 'cc-executive-management'];
        jQuery('.custom-checkbox').click(function () {
            jQuery('.person-row').fadeOut(370).fadeIn(370);
            var catindex = catarray[jQuery(this).parent().index()];
            var el = this;
            setTimeout(function () {
                if (jQuery(el).hasClass('activecheckbox')) {
                    if (jQuery('.activecheckbox').length == 1) {
                        jQuery('.person-row>div').show(0);
                    } else {
                        jQuery('.' + catindex).hide(0);
                    };
                } else {
                    if (!jQuery('.activecheckbox')[0]) {
                        jQuery('.person-row>div').hide(0);
                    };
                    jQuery('.' + catindex).show(0);
                };
                jQuery(el).toggleClass('activecheckbox');
            }, 330);
        });
    });

    jQuery(function () {
        $default_string = "";
        $defArray = jQuery('.filter');

        if ($defArray.length) {
            $defArray.each(function () {
                $default_string += jQuery(this).attr('data-filter') + ',';
            })
            if ($default_string.length) {
                $default_string = $default_string.slice(0, -1);

            }
        }

    });


}


function initSameHeight() {
    jQuery('.same-height-image .et_pb_column .et_pb_image').matchHeight({
        byRow: true,
        property: 'height',
        target: null,
        remove: false
    });

    jQuery('.post-type-archive-person .mfp-content .person-popup-content-row.person-popup-content-desc').matchHeight({
        byRow: true,
        property: 'height',
        target: null,
        remove: false
    });

    jQuery('.vertical-nav-tab .et_pb_all_tabs .et_pb_tab').matchHeight({
        byRow: false,
        property: 'height',
        target: null,
        remove: false
    });

    jQuery('.organization-partners .et_pb_image').matchHeight({
        byRow: true,
        property: 'height',
        target: null,
        remove: false
    });

    jQuery('.homepage-blurbs .et_pb_main_blurb_image').matchHeight({
        byRow: true,
        property: 'height',
        target: null,
        remove: false
    });

    jQuery('.industries-we-serve-section .et_pb_main_blurb_image').matchHeight({
        byRow: true,
        property: 'height',
        target: null,
        remove: false
    });

    jQuery('.porfolio-impact-section .porfolio-impact-row .et_pb_column .et_pb_blurb_container').matchHeight({
        byRow: true,
        property: 'height',
        target: null,
        remove: false
    });

}


function initFilterablePortfolioSameHeight() {
    //init
    setTimeout(function () {
        jQuery('.et_pb_filterable_portfolio_custom .et_pb_portfolio_item.et_pb_grid_item .et_portfolio_image').matchHeight({
            byRow: false,
            property: 'height',
            target: null,
            remove: false
        });
        jQuery('.et_pb_filterable_portfolio_custom').find('.et_pb_portfolio_filter a.active').click();
    }, 2000);

    //reinit
    var $the_portfolio = jQuery('.et_pb_filterable_portfolio_custom');
    $the_portfolio.on('click', '.et_pb_portfolio_filter a', function (e) {
        var $this = jQuery(this),
            $this_container = jQuery($this).closest('.et_pb_filterable_portfolio_custom');
        setTimeout(function () {
            jQuery.fn.matchHeight._maintainScroll = true;
            $this_container.find('.et_pb_portfolio_item.et_pb_grid_item .et_portfolio_image').matchHeight._update();
        }, 1000);
    });

}

function initTeamSlider() {

    var $grid_container = jQuery('.team-slider-item');

    $grid_container.imagesLoaded(function () {
        $grid_container.packery({
            itemSelector: '.masonry-item',
        });
    });
}

function initFilterablePortfolioSlider() {
    jQuery('.filterable-portfolio-slider').slick({
        infinite: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        dots: false,
        arrows: false,
        draggable: false,
        swipe: false
    });

    jQuery('.filterable-portfolio-menu_custom li a').each(function () {
       
        jQuery(this).click(function (e) {
            var index = jQuery(this).attr("data-slider");

            jQuery(this).addClass('active');
            jQuery(this).parent().siblings().find('a').removeClass('active');
            jQuery('.filterable-portfolio-slider').slick('slickGoTo', index);
            e.preventDefault();
        });
    });
}

function initNewsTicker() {
    jQuery('.news-section .news-feed ul').webTicker({
        height: '110px',
        moving: true
    });
}


function initPortfolioMobileSlider() {

    jQuery(document).on('click', '.et_pb_filterable_portfolio_custom .et_pb_portfolio_filters_custom .arrow-prev-fake', function (e) {
        var $this = jQuery(this),
            $nav_list = $this.closest('.et_pb_portfolio_filters_custom'),
            $active = $nav_list.find('ul li a.active').parent('li');
        

        $nav_list.find('ul li a').removeClass('active');

        if ($active.is('li:first-child')) {
            $nav_list.find('ul').find('li:last-of-type').children('a').trigger("click");
        } else {
            $active.prev('li').children('a').trigger("click");
        }
        e.preventDefault();
    });

    jQuery(document).on('click', '.et_pb_filterable_portfolio_custom .et_pb_portfolio_filters_custom .arrow-next-fake', function (e) {
        var $this = jQuery(this),
            $nav_list = $this.closest('.et_pb_portfolio_filters_custom'),
            $active = $nav_list.find('ul li a.active').parent('li');

        $nav_list.find('ul li a').removeClass('active');

        if ($active.is('li:last-of-type')) {
            $nav_list.find('ul').find('li:first-child').children('a').trigger("click");
        } else {
            $active.next('li').children('a').trigger("click");
        }
        e.preventDefault();
    });
}

function initTabMobileSlider() {

    jQuery('.vertical-nav-tab  .et_pb_tabs_controls').each(function () {
        jQuery(this).append('<div class="arrow-slick-fake"><a href="#" class="arrow-prev-fake"></a> <a href="#" class="arrow-next-fake"></a> </div>');
    });

    jQuery('.vertical-nav-tab .arrow-prev-fake').on('click', function (e) {
        var $this = jQuery(this),
            $nav_list = $this.closest('.et_pb_tabs_controls'),
            $active = $nav_list.find('.et_pb_tab_active');

        if ($active.is('li:first-child')) {
            $nav_list.find('li:last-of-type').children('a').trigger("click");
        } else {
            $active.prev('li').children('a').trigger("click");
        }
        e.preventDefault();
    });

    jQuery('.vertical-nav-tab .arrow-next-fake').on('click', function (e) {
        var $this = jQuery(this),
            $nav_list = $this.closest('.et_pb_tabs_controls'),
            $active = $nav_list.find('.et_pb_tab_active');

        if ($active.is('li:last-of-type')) {
            $nav_list.find('li:first-child').children('a').trigger("click");
        } else {
            $active.next('li').children('a').trigger("click");
        }
        e.preventDefault();

    });

}

function initStatSup() {
    jQuery('.money-figures-row .append-sup-a h3').append('<sup>(a)</sup>');
    jQuery('.money-figures-row .append-sup-b h3').append('<sup>(b)</sup>');
}

function initMuteVideo() {
    jQuery('.home .et_pb_slider video').prop('volume', 0)
    jQuery('.home .et_pb_slider video').prop('muted', true)
}

/*
function initTakeLSEPchar() {
    jQuery("body").children().each(function () {
        // jQuery(this).html(jQuery(this).html().replace(/ /g," "));
    });
}*/

function initParallax() {
    var introdeposit = 2900 - parseInt(jQuery(window).scrollTop());
    var lastScrollTop = 0;

    jQuery('.parallax-triangle-holder-left').each(function () {
        var deposit = parseInt(jQuery(this).css('background-position-y')) + introdeposit;
        jQuery(this).css('background-position-y', deposit + "px");
    });
    jQuery('.parallax-triangle-holder-right').each(function () {
        var deposit = parseInt(jQuery(this).css('background-position-y')) + introdeposit;
        jQuery(this).css('background-position-y', deposit + "px");
    });

    jQuery(document).ready(function () {
        jQuery(window).scroll(function () {
            var st = jQuery(this).scrollTop();
            var easing = 0.9;

            jQuery('.parallax-triangle-holder-left').each(function () {
                var lypos = jQuery(this).css('background-position-y');

                if (st >= lastScrollTop) {
                    var deposit = st - lastScrollTop;
                    jQuery(this).css('background-position-y', (parseInt(lypos) - (deposit + (deposit * easing))) + "px");
                } else if (st < lastScrollTop) {
                    var deposit = lastScrollTop - st;
                    jQuery(this).css('background-position-y', (parseInt(lypos) + (deposit + (deposit * easing))) + "px");
                }
            });
            jQuery('.parallax-triangle-holder-right').each(function () {
                var lypos = jQuery(this).css('background-position-y');

                if (st >= lastScrollTop) {
                    var deposit = st - lastScrollTop;
                    jQuery(this).css('background-position-y', (parseInt(lypos) - (deposit + (deposit * easing))) + "px");
                } else if (st < lastScrollTop) {
                    var deposit = lastScrollTop - st;
                    jQuery(this).css('background-position-y', (parseInt(lypos) + (deposit + (deposit * easing))) + "px");
                }
            });

            lastScrollTop = st;
            //console.log( jQuery( this ).scrollTop() );
        });
    });
    // console.log( jQuery('#controlled-style-tag').html() );
}

function initPartnerLogo() {
    jQuery('.partner-firm-logo .et_pb_image_wrap').each(function () {
        jQuery(this).addClass('et_pb_image_cell');
        jQuery(this).wrapInner('<div class="image-cell"></div>');
    });
}

/* PODCAST API */
function onFetchPodcasts() {
    var root = ".our-episodes-section ";

    if (jQuery(root).length > 0) {
        var page = 1;

        jQuery(root).on("click", ".podcasts-pagination .pagination-item", function (e) {
            e.preventDefault();

            var dataPage = jQuery(this).attr("data-page");

            if (dataPage === "next") {
                page = page + 1;
            } else if (dataPage === "prev") {
                page = page - 1;
            } else {
                page = parseInt(dataPage);
            }

            var url = '/wp-json/podcasts/list';
            var params = {
                page: page
            };

            jQuery(root).append('<div class="ajaxloader">Loading...</div>');

            axios.post(url, params)
                .then(response => {
                    if (response) {
                        /* append updated data */
                        jQuery(root + ".our-episodes-row").html(response.data.html);

                        /* remove loader */
                        jQuery(root + ".ajaxloader").remove();

                        /* scroll page to top */
                        if (jQuery(window).scrollTop() > jQuery(root).offset().top + jQuery("#main-header").outerHeight()) {
                            jQuery("body, html").animate({
                                scrollTop: jQuery(root).offset().top - jQuery("#main-header").outerHeight()
                            }, 300);
                        }

                        /* Reinit dependencies */
                        initMatchHeight();
                        initAudioPlayer();
                    }
                });
        });
    }
}

/*========================================
 *  JQUERY PLUGINS
 *  - axios
 *  - jquery-match-height
 *  - slick
 *  - isotope
 *  - packery for isotope
 *  - webticker
 *  -images loaded
 *========================================*/
/* axios v0.21.1 | (c) 2020 by Matt Zabriskie */
! function (e, t) {
    "object" == typeof exports && "object" == typeof module ? module.exports = t() : "function" == typeof define && define.amd ? define([], t) : "object" == typeof exports ? exports.axios = t() : e.axios = t()
}(this, function () {
    return function (e) {
        function t(r) {
            if (n[r]) return n[r].exports;
            var o = n[r] = {
                exports: {},
                id: r,
                loaded: !1
            };
            return e[r].call(o.exports, o, o.exports, t), o.loaded = !0, o.exports
        }
        var n = {};
        return t.m = e, t.c = n, t.p = "", t(0)
    }([function (e, t, n) {
        e.exports = n(1)
    }, function (e, t, n) {
        "use strict";

        function r(e) {
            var t = new i(e),
                n = s(i.prototype.request, t);
            return o.extend(n, i.prototype, t), o.extend(n, t), n
        }
        var o = n(2),
            s = n(3),
            i = n(4),
            a = n(22),
            u = n(10),
            c = r(u);
        c.Axios = i, c.create = function (e) {
            return r(a(c.defaults, e))
        }, c.Cancel = n(23), c.CancelToken = n(24), c.isCancel = n(9), c.all = function (e) {
            return Promise.all(e)
        }, c.spread = n(25), c.isAxiosError = n(26), e.exports = c, e.exports.default = c
    }, function (e, t, n) {
        "use strict";

        function r(e) {
            return "[object Array]" === R.call(e)
        }

        function o(e) {
            return "undefined" == typeof e
        }

        function s(e) {
            return null !== e && !o(e) && null !== e.constructor && !o(e.constructor) && "function" == typeof e.constructor.isBuffer && e.constructor.isBuffer(e)
        }

        function i(e) {
            return "[object ArrayBuffer]" === R.call(e)
        }

        function a(e) {
            return "undefined" != typeof FormData && e instanceof FormData
        }

        function u(e) {
            var t;
            return t = "undefined" != typeof ArrayBuffer && ArrayBuffer.isView ? ArrayBuffer.isView(e) : e && e.buffer && e.buffer instanceof ArrayBuffer
        }

        function c(e) {
            return "string" == typeof e
        }

        function f(e) {
            return "number" == typeof e
        }

        function p(e) {
            return null !== e && "object" == typeof e
        }

        function d(e) {
            if ("[object Object]" !== R.call(e)) return !1;
            var t = Object.getPrototypeOf(e);
            return null === t || t === Object.prototype
        }

        function l(e) {
            return "[object Date]" === R.call(e)
        }

        function h(e) {
            return "[object File]" === R.call(e)
        }

        function m(e) {
            return "[object Blob]" === R.call(e)
        }

        function y(e) {
            return "[object Function]" === R.call(e)
        }

        function g(e) {
            return p(e) && y(e.pipe)
        }

        function v(e) {
            return "undefined" != typeof URLSearchParams && e instanceof URLSearchParams
        }

        function x(e) {
            return e.replace(/^\s*/, "").replace(/\s*$/, "")
        }

        function w() {
            return ("undefined" == typeof navigator || "ReactNative" !== navigator.product && "NativeScript" !== navigator.product && "NS" !== navigator.product) && ("undefined" != typeof window && "undefined" != typeof document)
        }

        function b(e, t) {
            if (null !== e && "undefined" != typeof e)
                if ("object" != typeof e && (e = [e]), r(e))
                    for (var n = 0, o = e.length; n < o; n++) t.call(null, e[n], n, e);
                else
                    for (var s in e) Object.prototype.hasOwnProperty.call(e, s) && t.call(null, e[s], s, e)
        }

        function E() {
            function e(e, n) {
                d(t[n]) && d(e) ? t[n] = E(t[n], e) : d(e) ? t[n] = E({}, e) : r(e) ? t[n] = e.slice() : t[n] = e
            }
            for (var t = {}, n = 0, o = arguments.length; n < o; n++) b(arguments[n], e);
            return t
        }

        function j(e, t, n) {
            return b(t, function (t, r) {
                n && "function" == typeof t ? e[r] = S(t, n) : e[r] = t
            }), e
        }

        function C(e) {
            return 65279 === e.charCodeAt(0) && (e = e.slice(1)), e
        }
        var S = n(3),
            R = Object.prototype.toString;
        e.exports = {
            isArray: r,
            isArrayBuffer: i,
            isBuffer: s,
            isFormData: a,
            isArrayBufferView: u,
            isString: c,
            isNumber: f,
            isObject: p,
            isPlainObject: d,
            isUndefined: o,
            isDate: l,
            isFile: h,
            isBlob: m,
            isFunction: y,
            isStream: g,
            isURLSearchParams: v,
            isStandardBrowserEnv: w,
            forEach: b,
            merge: E,
            extend: j,
            trim: x,
            stripBOM: C
        }
    }, function (e, t) {
        "use strict";
        e.exports = function (e, t) {
            return function () {
                for (var n = new Array(arguments.length), r = 0; r < n.length; r++) n[r] = arguments[r];
                return e.apply(t, n)
            }
        }
    }, function (e, t, n) {
        "use strict";

        function r(e) {
            this.defaults = e, this.interceptors = {
                request: new i,
                response: new i
            }
        }
        var o = n(2),
            s = n(5),
            i = n(6),
            a = n(7),
            u = n(22);
        r.prototype.request = function (e) {
            "string" == typeof e ? (e = arguments[1] || {}, e.url = arguments[0]) : e = e || {}, e = u(this.defaults, e), e.method ? e.method = e.method.toLowerCase() : this.defaults.method ? e.method = this.defaults.method.toLowerCase() : e.method = "get";
            var t = [a, void 0],
                n = Promise.resolve(e);
            for (this.interceptors.request.forEach(function (e) {
                    t.unshift(e.fulfilled, e.rejected)
                }), this.interceptors.response.forEach(function (e) {
                    t.push(e.fulfilled, e.rejected)
                }); t.length;) n = n.then(t.shift(), t.shift());
            return n
        }, r.prototype.getUri = function (e) {
            return e = u(this.defaults, e), s(e.url, e.params, e.paramsSerializer).replace(/^\?/, "")
        }, o.forEach(["delete", "get", "head", "options"], function (e) {
            r.prototype[e] = function (t, n) {
                return this.request(u(n || {}, {
                    method: e,
                    url: t,
                    data: (n || {}).data
                }))
            }
        }), o.forEach(["post", "put", "patch"], function (e) {
            r.prototype[e] = function (t, n, r) {
                return this.request(u(r || {}, {
                    method: e,
                    url: t,
                    data: n
                }))
            }
        }), e.exports = r
    }, function (e, t, n) {
        "use strict";

        function r(e) {
            return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+").replace(/%5B/gi, "[").replace(/%5D/gi, "]")
        }
        var o = n(2);
        e.exports = function (e, t, n) {
            if (!t) return e;
            var s;
            if (n) s = n(t);
            else if (o.isURLSearchParams(t)) s = t.toString();
            else {
                var i = [];
                o.forEach(t, function (e, t) {
                    null !== e && "undefined" != typeof e && (o.isArray(e) ? t += "[]" : e = [e], o.forEach(e, function (e) {
                        o.isDate(e) ? e = e.toISOString() : o.isObject(e) && (e = JSON.stringify(e)), i.push(r(t) + "=" + r(e))
                    }))
                }), s = i.join("&")
            }
            if (s) {
                var a = e.indexOf("#");
                a !== -1 && (e = e.slice(0, a)), e += (e.indexOf("?") === -1 ? "?" : "&") + s
            }
            return e
        }
    }, function (e, t, n) {
        "use strict";

        function r() {
            this.handlers = []
        }
        var o = n(2);
        r.prototype.use = function (e, t) {
            return this.handlers.push({
                fulfilled: e,
                rejected: t
            }), this.handlers.length - 1
        }, r.prototype.eject = function (e) {
            this.handlers[e] && (this.handlers[e] = null)
        }, r.prototype.forEach = function (e) {
            o.forEach(this.handlers, function (t) {
                null !== t && e(t)
            })
        }, e.exports = r
    }, function (e, t, n) {
        "use strict";

        function r(e) {
            e.cancelToken && e.cancelToken.throwIfRequested()
        }
        var o = n(2),
            s = n(8),
            i = n(9),
            a = n(10);
        e.exports = function (e) {
            r(e), e.headers = e.headers || {}, e.data = s(e.data, e.headers, e.transformRequest), e.headers = o.merge(e.headers.common || {}, e.headers[e.method] || {}, e.headers), o.forEach(["delete", "get", "head", "post", "put", "patch", "common"], function (t) {
                delete e.headers[t]
            });
            var t = e.adapter || a.adapter;
            return t(e).then(function (t) {
                return r(e), t.data = s(t.data, t.headers, e.transformResponse), t
            }, function (t) {
                return i(t) || (r(e), t && t.response && (t.response.data = s(t.response.data, t.response.headers, e.transformResponse))), Promise.reject(t)
            })
        }
    }, function (e, t, n) {
        "use strict";
        var r = n(2);
        e.exports = function (e, t, n) {
            return r.forEach(n, function (n) {
                e = n(e, t)
            }), e
        }
    }, function (e, t) {
        "use strict";
        e.exports = function (e) {
            return !(!e || !e.__CANCEL__)
        }
    }, function (e, t, n) {
        "use strict";

        function r(e, t) {
            !s.isUndefined(e) && s.isUndefined(e["Content-Type"]) && (e["Content-Type"] = t)
        }

        function o() {
            var e;
            return "undefined" != typeof XMLHttpRequest ? e = n(12) : "undefined" != typeof process && "[object process]" === Object.prototype.toString.call(process) && (e = n(12)), e
        }
        var s = n(2),
            i = n(11),
            a = {
                "Content-Type": "application/x-www-form-urlencoded"
            },
            u = {
                adapter: o(),
                transformRequest: [function (e, t) {
                    return i(t, "Accept"), i(t, "Content-Type"), s.isFormData(e) || s.isArrayBuffer(e) || s.isBuffer(e) || s.isStream(e) || s.isFile(e) || s.isBlob(e) ? e : s.isArrayBufferView(e) ? e.buffer : s.isURLSearchParams(e) ? (r(t, "application/x-www-form-urlencoded;charset=utf-8"), e.toString()) : s.isObject(e) ? (r(t, "application/json;charset=utf-8"), JSON.stringify(e)) : e
                }],
                transformResponse: [function (e) {
                    if ("string" == typeof e) try {
                        e = JSON.parse(e)
                    } catch (e) {}
                    return e
                }],
                timeout: 0,
                xsrfCookieName: "XSRF-TOKEN",
                xsrfHeaderName: "X-XSRF-TOKEN",
                maxContentLength: -1,
                maxBodyLength: -1,
                validateStatus: function (e) {
                    return e >= 200 && e < 300
                }
            };
        u.headers = {
            common: {
                Accept: "application/json, text/plain, */*"
            }
        }, s.forEach(["delete", "get", "head"], function (e) {
            u.headers[e] = {}
        }), s.forEach(["post", "put", "patch"], function (e) {
            u.headers[e] = s.merge(a)
        }), e.exports = u
    }, function (e, t, n) {
        "use strict";
        var r = n(2);
        e.exports = function (e, t) {
            r.forEach(e, function (n, r) {
                r !== t && r.toUpperCase() === t.toUpperCase() && (e[t] = n, delete e[r])
            })
        }
    }, function (e, t, n) {
        "use strict";
        var r = n(2),
            o = n(13),
            s = n(16),
            i = n(5),
            a = n(17),
            u = n(20),
            c = n(21),
            f = n(14);
        e.exports = function (e) {
            return new Promise(function (t, n) {
                var p = e.data,
                    d = e.headers;
                r.isFormData(p) && delete d["Content-Type"];
                var l = new XMLHttpRequest;
                if (e.auth) {
                    var h = e.auth.username || "",
                        m = e.auth.password ? unescape(encodeURIComponent(e.auth.password)) : "";
                    d.Authorization = "Basic " + btoa(h + ":" + m)
                }
                var y = a(e.baseURL, e.url);
                if (l.open(e.method.toUpperCase(), i(y, e.params, e.paramsSerializer), !0), l.timeout = e.timeout, l.onreadystatechange = function () {
                        if (l && 4 === l.readyState && (0 !== l.status || l.responseURL && 0 === l.responseURL.indexOf("file:"))) {
                            var r = "getAllResponseHeaders" in l ? u(l.getAllResponseHeaders()) : null,
                                s = e.responseType && "text" !== e.responseType ? l.response : l.responseText,
                                i = {
                                    data: s,
                                    status: l.status,
                                    statusText: l.statusText,
                                    headers: r,
                                    config: e,
                                    request: l
                                };
                            o(t, n, i), l = null
                        }
                    }, l.onabort = function () {
                        l && (n(f("Request aborted", e, "ECONNABORTED", l)), l = null)
                    }, l.onerror = function () {
                        n(f("Network Error", e, null, l)), l = null
                    }, l.ontimeout = function () {
                        var t = "timeout of " + e.timeout + "ms exceeded";
                        e.timeoutErrorMessage && (t = e.timeoutErrorMessage), n(f(t, e, "ECONNABORTED", l)), l = null
                    }, r.isStandardBrowserEnv()) {
                    var g = (e.withCredentials || c(y)) && e.xsrfCookieName ? s.read(e.xsrfCookieName) : void 0;
                    g && (d[e.xsrfHeaderName] = g)
                }
                if ("setRequestHeader" in l && r.forEach(d, function (e, t) {
                        "undefined" == typeof p && "content-type" === t.toLowerCase() ? delete d[t] : l.setRequestHeader(t, e)
                    }), r.isUndefined(e.withCredentials) || (l.withCredentials = !!e.withCredentials), e.responseType) try {
                    l.responseType = e.responseType
                } catch (t) {
                    if ("json" !== e.responseType) throw t
                }
                "function" == typeof e.onDownloadProgress && l.addEventListener("progress", e.onDownloadProgress), "function" == typeof e.onUploadProgress && l.upload && l.upload.addEventListener("progress", e.onUploadProgress), e.cancelToken && e.cancelToken.promise.then(function (e) {
                    l && (l.abort(), n(e), l = null)
                }), p || (p = null), l.send(p)
            })
        }
    }, function (e, t, n) {
        "use strict";
        var r = n(14);
        e.exports = function (e, t, n) {
            var o = n.config.validateStatus;
            n.status && o && !o(n.status) ? t(r("Request failed with status code " + n.status, n.config, null, n.request, n)) : e(n)
        }
    }, function (e, t, n) {
        "use strict";
        var r = n(15);
        e.exports = function (e, t, n, o, s) {
            var i = new Error(e);
            return r(i, t, n, o, s)
        }
    }, function (e, t) {
        "use strict";
        e.exports = function (e, t, n, r, o) {
            return e.config = t, n && (e.code = n), e.request = r, e.response = o, e.isAxiosError = !0, e.toJSON = function () {
                return {
                    message: this.message,
                    name: this.name,
                    description: this.description,
                    number: this.number,
                    fileName: this.fileName,
                    lineNumber: this.lineNumber,
                    columnNumber: this.columnNumber,
                    stack: this.stack,
                    config: this.config,
                    code: this.code
                }
            }, e
        }
    }, function (e, t, n) {
        "use strict";
        var r = n(2);
        e.exports = r.isStandardBrowserEnv() ? function () {
            return {
                write: function (e, t, n, o, s, i) {
                    var a = [];
                    a.push(e + "=" + encodeURIComponent(t)), r.isNumber(n) && a.push("expires=" + new Date(n).toGMTString()), r.isString(o) && a.push("path=" + o), r.isString(s) && a.push("domain=" + s), i === !0 && a.push("secure"), document.cookie = a.join("; ")
                },
                read: function (e) {
                    var t = document.cookie.match(new RegExp("(^|;\\s*)(" + e + ")=([^;]*)"));
                    return t ? decodeURIComponent(t[3]) : null
                },
                remove: function (e) {
                    this.write(e, "", Date.now() - 864e5)
                }
            }
        }() : function () {
            return {
                write: function () {},
                read: function () {
                    return null
                },
                remove: function () {}
            }
        }()
    }, function (e, t, n) {
        "use strict";
        var r = n(18),
            o = n(19);
        e.exports = function (e, t) {
            return e && !r(t) ? o(e, t) : t
        }
    }, function (e, t) {
        "use strict";
        e.exports = function (e) {
            return /^([a-z][a-z\d\+\-\.]*:)?\/\//i.test(e)
        }
    }, function (e, t) {
        "use strict";
        e.exports = function (e, t) {
            return t ? e.replace(/\/+$/, "") + "/" + t.replace(/^\/+/, "") : e
        }
    }, function (e, t, n) {
        "use strict";
        var r = n(2),
            o = ["age", "authorization", "content-length", "content-type", "etag", "expires", "from", "host", "if-modified-since", "if-unmodified-since", "last-modified", "location", "max-forwards", "proxy-authorization", "referer", "retry-after", "user-agent"];
        e.exports = function (e) {
            var t, n, s, i = {};
            return e ? (r.forEach(e.split("\n"), function (e) {
                if (s = e.indexOf(":"), t = r.trim(e.substr(0, s)).toLowerCase(), n = r.trim(e.substr(s + 1)), t) {
                    if (i[t] && o.indexOf(t) >= 0) return;
                    "set-cookie" === t ? i[t] = (i[t] ? i[t] : []).concat([n]) : i[t] = i[t] ? i[t] + ", " + n : n
                }
            }), i) : i
        }
    }, function (e, t, n) {
        "use strict";
        var r = n(2);
        e.exports = r.isStandardBrowserEnv() ? function () {
            function e(e) {
                var t = e;
                return n && (o.setAttribute("href", t), t = o.href), o.setAttribute("href", t), {
                    href: o.href,
                    protocol: o.protocol ? o.protocol.replace(/:$/, "") : "",
                    host: o.host,
                    search: o.search ? o.search.replace(/^\?/, "") : "",
                    hash: o.hash ? o.hash.replace(/^#/, "") : "",
                    hostname: o.hostname,
                    port: o.port,
                    pathname: "/" === o.pathname.charAt(0) ? o.pathname : "/" + o.pathname
                }
            }
            var t, n = /(msie|trident)/i.test(navigator.userAgent),
                o = document.createElement("a");
            return t = e(window.location.href),
                function (n) {
                    var o = r.isString(n) ? e(n) : n;
                    return o.protocol === t.protocol && o.host === t.host
                }
        }() : function () {
            return function () {
                return !0
            }
        }()
    }, function (e, t, n) {
        "use strict";
        var r = n(2);
        e.exports = function (e, t) {
            function n(e, t) {
                return r.isPlainObject(e) && r.isPlainObject(t) ? r.merge(e, t) : r.isPlainObject(t) ? r.merge({}, t) : r.isArray(t) ? t.slice() : t
            }

            function o(o) {
                r.isUndefined(t[o]) ? r.isUndefined(e[o]) || (s[o] = n(void 0, e[o])) : s[o] = n(e[o], t[o])
            }
            t = t || {};
            var s = {},
                i = ["url", "method", "data"],
                a = ["headers", "auth", "proxy", "params"],
                u = ["baseURL", "transformRequest", "transformResponse", "paramsSerializer", "timeout", "timeoutMessage", "withCredentials", "adapter", "responseType", "xsrfCookieName", "xsrfHeaderName", "onUploadProgress", "onDownloadProgress", "decompress", "maxContentLength", "maxBodyLength", "maxRedirects", "transport", "httpAgent", "httpsAgent", "cancelToken", "socketPath", "responseEncoding"],
                c = ["validateStatus"];
            r.forEach(i, function (e) {
                r.isUndefined(t[e]) || (s[e] = n(void 0, t[e]))
            }), r.forEach(a, o), r.forEach(u, function (o) {
                r.isUndefined(t[o]) ? r.isUndefined(e[o]) || (s[o] = n(void 0, e[o])) : s[o] = n(void 0, t[o])
            }), r.forEach(c, function (r) {
                r in t ? s[r] = n(e[r], t[r]) : r in e && (s[r] = n(void 0, e[r]))
            });
            var f = i.concat(a).concat(u).concat(c),
                p = Object.keys(e).concat(Object.keys(t)).filter(function (e) {
                    return f.indexOf(e) === -1
                });
            return r.forEach(p, o), s
        }
    }, function (e, t) {
        "use strict";

        function n(e) {
            this.message = e
        }
        n.prototype.toString = function () {
            return "Cancel" + (this.message ? ": " + this.message : "")
        }, n.prototype.__CANCEL__ = !0, e.exports = n
    }, function (e, t, n) {
        "use strict";

        function r(e) {
            if ("function" != typeof e) throw new TypeError("executor must be a function.");
            var t;
            this.promise = new Promise(function (e) {
                t = e
            });
            var n = this;
            e(function (e) {
                n.reason || (n.reason = new o(e), t(n.reason))
            })
        }
        var o = n(23);
        r.prototype.throwIfRequested = function () {
            if (this.reason) throw this.reason
        }, r.source = function () {
            var e, t = new r(function (t) {
                e = t
            });
            return {
                token: t,
                cancel: e
            }
        }, e.exports = r
    }, function (e, t) {
        "use strict";
        e.exports = function (e) {
            return function (t) {
                return e.apply(null, t)
            }
        }
    }, function (e, t) {
        "use strict";
        e.exports = function (e) {
            return "object" == typeof e && e.isAxiosError === !0
        }
    }])
});
//# sourceMappingURL=axios.min.map
/*
 * jquery-match-height master by @liabru
 * http://brm.io/jquery-match-height/
 * License MIT
 */
! function (t) {
    "use strict";
    "function" == typeof define && define.amd ? define(["jquery"], t) : "undefined" != typeof module && module.exports ? module.exports = t(require("jquery")) : t(jQuery)
}(function (t) {
    var e = -1,
        o = -1,
        a = function (t) {
            return parseFloat(t) || 0
        },
        i = function (e) {
            var o = 1,
                i = t(e),
                n = null,
                r = [];
            return i.each(function () {
                var e = t(this),
                    i = e.offset().top - a(e.css("margin-top")),
                    s = r.length > 0 ? r[r.length - 1] : null;
                null === s ? r.push(e) : Math.floor(Math.abs(n - i)) <= o ? r[r.length - 1] = s.add(e) : r.push(e), n = i
            }), r
        },
        n = function (e) {
            var o = {
                byRow: !0,
                property: "height",
                target: null,
                remove: !1
            };
            return "object" == typeof e ? t.extend(o, e) : ("boolean" == typeof e ? o.byRow = e : "remove" === e && (o.remove = !0), o)
        },
        r = t.fn.matchHeight = function (e) {
            var o = n(e);
            if (o.remove) {
                var a = this;
                return this.css(o.property, ""), t.each(r._groups, function (t, e) {
                    e.elements = e.elements.not(a)
                }), this
            }
            return this.length <= 1 && !o.target ? this : (r._groups.push({
                elements: this,
                options: o
            }), r._apply(this, o), this)
        };
    r.version = "master", r._groups = [], r._throttle = 80, r._maintainScroll = !1, r._beforeUpdate = null,
        r._afterUpdate = null, r._rows = i, r._parse = a, r._parseOptions = n, r._apply = function (e, o) {
            var s = n(o),
                h = t(e),
                l = [h],
                c = t(window).scrollTop(),
                p = t("html").outerHeight(!0),
                d = h.parents().filter(":hidden");
            return d.each(function () {
                    var e = t(this);
                    e.data("style-cache", e.attr("style"))
                }), d.css("display", "block"), s.byRow && !s.target && (h.each(function () {
                    var e = t(this),
                        o = e.css("display");
                    "inline-block" !== o && "flex" !== o && "inline-flex" !== o && (o = "block"), e.data("style-cache", e.attr("style")), e.css({
                        display: o,
                        "padding-top": "0",
                        "padding-bottom": "0",
                        "margin-top": "0",
                        "margin-bottom": "0",
                        "border-top-width": "0",
                        "border-bottom-width": "0",
                        height: "100px",
                        overflow: "hidden"
                    })
                }), l = i(h), h.each(function () {
                    var e = t(this);
                    e.attr("style", e.data("style-cache") || "")
                })), t.each(l, function (e, o) {
                    var i = t(o),
                        n = 0;
                    if (s.target) n = s.target.outerHeight(!1);
                    else {
                        if (s.byRow && i.length <= 1) return void i.css(s.property, "");
                        i.each(function () {
                            var e = t(this),
                                o = e.attr("style"),
                                a = e.css("display");
                            "inline-block" !== a && "flex" !== a && "inline-flex" !== a && (a = "block");
                            var i = {
                                display: a
                            };
                            i[s.property] = "", e.css(i), e.outerHeight(!1) > n && (n = e.outerHeight(!1)), o ? e.attr("style", o) : e.css("display", "")
                        })
                    }
                    i.each(function () {
                        var e = t(this),
                            o = 0;
                        s.target && e.is(s.target) || ("border-box" !== e.css("box-sizing") && (o += a(e.css("border-top-width")) + a(e.css("border-bottom-width")), o += a(e.css("padding-top")) + a(e.css("padding-bottom"))), e.css(s.property, n - o + "px"))
                    })
                }), d.each(function () {
                    var e = t(this);
                    e.attr("style", e.data("style-cache") || null)
                }), r._maintainScroll && t(window).scrollTop(c / p * t("html").outerHeight(!0)),
                this
        }, r._applyDataApi = function () {
            var e = {};
            t("[data-match-height], [data-mh]").each(function () {
                var o = t(this),
                    a = o.attr("data-mh") || o.attr("data-match-height");
                a in e ? e[a] = e[a].add(o) : e[a] = o
            }), t.each(e, function () {
                this.matchHeight(!0)
            })
        };
    var s = function (e) {
        r._beforeUpdate && r._beforeUpdate(e, r._groups), t.each(r._groups, function () {
            r._apply(this.elements, this.options)
        }), r._afterUpdate && r._afterUpdate(e, r._groups)
    };
    r._update = function (a, i) {
        if (i && "resize" === i.type) {
            var n = t(window).width();
            if (n === e) return;
            e = n;
        }
        a ? -1 === o && (o = setTimeout(function () {
            s(i), o = -1
        }, r._throttle)) : s(i)
    }, t(r._applyDataApi), t(window).bind("load", function (t) {
        r._update(!1, t)
    }), t(window).bind("resize orientationchange", function (t) {
        r._update(!0, t)
    })
});


/*
 _ _      _       _
 ___| (_) ___| | __  (_)___
 / __| | |/ __| |/ /  | / __|
 \__ \ | | (__|   < _ | \__ \
 |___/_|_|\___|_|\_(_)/ |___/
 |__/

 Version: 1.6.0
 Author: Ken Wheeler
 Website: http://kenwheeler.github.io
 Docs: http://kenwheeler.github.io/slick
 Repo: http://github.com/kenwheeler/slick
 Issues: http://github.com/kenwheeler/slick/issues

 */
! function (a) {
    "use strict";
    "function" == typeof define && define.amd ? define(["jquery"], a) : "undefined" != typeof exports ? module.exports = a(require("jquery")) : a(jQuery)
}(function (a) {
    "use strict";
    var b = window.Slick || {};
    b = function () {
        function c(c, d) {
            var f, e = this;
            e.defaults = {
                accessibility: !0,
                adaptiveHeight: !1,
                appendArrows: a(c),
                appendDots: a(c),
                arrows: !0,
                asNavFor: null,
                prevArrow: '<button type="button" data-role="none" class="slick-prev" aria-label="Previous" tabindex="0" role="button">Previous</button>',
                nextArrow: '<button type="button" data-role="none" class="slick-next" aria-label="Next" tabindex="0" role="button">Next</button>',
                autoplay: !1,
                autoplaySpeed: 3e3,
                centerMode: !1,
                centerPadding: "50px",
                cssEase: "ease",
                customPaging: function (b, c) {
                    return a('<button type="button" data-role="none" role="button" tabindex="0" />').text(c + 1)
                },
                dots: !1,
                dotsClass: "slick-dots",
                draggable: !0,
                easing: "linear",
                edgeFriction: .35,
                fade: !1,
                focusOnSelect: !1,
                infinite: !0,
                initialSlide: 0,
                lazyLoad: "ondemand",
                mobileFirst: !1,
                pauseOnHover: !0,
                pauseOnFocus: !0,
                pauseOnDotsHover: !1,
                respondTo: "window",
                responsive: null,
                rows: 1,
                rtl: !1,
                slide: "",
                slidesPerRow: 1,
                slidesToShow: 1,
                slidesToScroll: 1,
                speed: 500,
                swipe: !0,
                swipeToSlide: !1,
                touchMove: !0,
                touchThreshold: 5,
                useCSS: !0,
                useTransform: !0,
                variableWidth: !1,
                vertical: !1,
                verticalSwiping: !1,
                waitForAnimate: !0,
                zIndex: 1e3
            }, e.initials = {
                animating: !1,
                dragging: !1,
                autoPlayTimer: null,
                currentDirection: 0,
                currentLeft: null,
                currentSlide: 0,
                direction: 1,
                $dots: null,
                listWidth: null,
                listHeight: null,
                loadIndex: 0,
                $nextArrow: null,
                $prevArrow: null,
                slideCount: null,
                slideWidth: null,
                $slideTrack: null,
                $slides: null,
                sliding: !1,
                slideOffset: 0,
                swipeLeft: null,
                $list: null,
                touchObject: {},
                transformsEnabled: !1,
                unslicked: !1
            }, a.extend(e, e.initials), e.activeBreakpoint = null, e.animType = null, e.animProp = null, e.breakpoints = [], e.breakpointSettings = [], e.cssTransitions = !1, e.focussed = !1, e.interrupted = !1, e.hidden = "hidden", e.paused = !0, e.positionProp = null, e.respondTo = null, e.rowCount = 1, e.shouldClick = !0, e.$slider = a(c), e.$slidesCache = null, e.transformType = null, e.transitionType = null, e.visibilityChange = "visibilitychange", e.windowWidth = 0, e.windowTimer = null, f = a(c).data("slick") || {}, e.options = a.extend({}, e.defaults, d, f), e.currentSlide = e.options.initialSlide, e.originalSettings = e.options, "undefined" != typeof document.mozHidden ? (e.hidden = "mozHidden", e.visibilityChange = "mozvisibilitychange") : "undefined" != typeof document.webkitHidden && (e.hidden = "webkitHidden", e.visibilityChange = "webkitvisibilitychange"), e.autoPlay = a.proxy(e.autoPlay, e), e.autoPlayClear = a.proxy(e.autoPlayClear, e), e.autoPlayIterator = a.proxy(e.autoPlayIterator, e), e.changeSlide = a.proxy(e.changeSlide, e), e.clickHandler = a.proxy(e.clickHandler, e), e.selectHandler = a.proxy(e.selectHandler, e), e.setPosition = a.proxy(e.setPosition, e), e.swipeHandler = a.proxy(e.swipeHandler, e), e.dragHandler = a.proxy(e.dragHandler, e), e.keyHandler = a.proxy(e.keyHandler, e), e.instanceUid = b++, e.htmlExpr = /^(?:\s*(<[\w\W]+>)[^>]*)$/, e.registerBreakpoints(), e.init(!0)
        }
        var b = 0;
        return c
    }(), b.prototype.activateADA = function () {
        var a = this;
        a.$slideTrack.find(".slick-active").attr({
            "aria-hidden": "false"
        }).find("a, input, button, select").attr({
            tabindex: "0"
        })
    }, b.prototype.addSlide = b.prototype.slickAdd = function (b, c, d) {
        var e = this;
        if ("boolean" == typeof c) d = c, c = null;
        else if (0 > c || c >= e.slideCount) return !1;
        e.unload(), "number" == typeof c ? 0 === c && 0 === e.$slides.length ? a(b).appendTo(e.$slideTrack) : d ? a(b).insertBefore(e.$slides.eq(c)) : a(b).insertAfter(e.$slides.eq(c)) : d === !0 ? a(b).prependTo(e.$slideTrack) : a(b).appendTo(e.$slideTrack), e.$slides = e.$slideTrack.children(this.options.slide), e.$slideTrack.children(this.options.slide).detach(), e.$slideTrack.append(e.$slides), e.$slides.each(function (b, c) {
            a(c).attr("data-slick-index", b)
        }), e.$slidesCache = e.$slides, e.reinit()
    }, b.prototype.animateHeight = function () {
        var a = this;
        if (1 === a.options.slidesToShow && a.options.adaptiveHeight === !0 && a.options.vertical === !1) {
            var b = a.$slides.eq(a.currentSlide).outerHeight(!0);
            a.$list.animate({
                height: b
            }, a.options.speed)
        }
    }, b.prototype.animateSlide = function (b, c) {
        var d = {},
            e = this;
        e.animateHeight(), e.options.rtl === !0 && e.options.vertical === !1 && (b = -b), e.transformsEnabled === !1 ? e.options.vertical === !1 ? e.$slideTrack.animate({
            left: b
        }, e.options.speed, e.options.easing, c) : e.$slideTrack.animate({
            top: b
        }, e.options.speed, e.options.easing, c) : e.cssTransitions === !1 ? (e.options.rtl === !0 && (e.currentLeft = -e.currentLeft), a({
            animStart: e.currentLeft
        }).animate({
            animStart: b
        }, {
            duration: e.options.speed,
            easing: e.options.easing,
            step: function (a) {
                a = Math.ceil(a), e.options.vertical === !1 ? (d[e.animType] = "translate(" + a + "px, 0px)", e.$slideTrack.css(d)) : (d[e.animType] = "translate(0px," + a + "px)", e.$slideTrack.css(d))
            },
            complete: function () {
                c && c.call()
            }
        })) : (e.applyTransition(), b = Math.ceil(b), e.options.vertical === !1 ? d[e.animType] = "translate3d(" + b + "px, 0px, 0px)" : d[e.animType] = "translate3d(0px," + b + "px, 0px)", e.$slideTrack.css(d), c && setTimeout(function () {
            e.disableTransition(), c.call()
        }, e.options.speed))
    }, b.prototype.getNavTarget = function () {
        var b = this,
            c = b.options.asNavFor;
        return c && null !== c && (c = a(c).not(b.$slider)), c
    }, b.prototype.asNavFor = function (b) {
        var c = this,
            d = c.getNavTarget();
        null !== d && "object" == typeof d && d.each(function () {
            var c = a(this).slick("getSlick");
            c.unslicked || c.slideHandler(b, !0)
        })
    }, b.prototype.applyTransition = function (a) {
        var b = this,
            c = {};
        b.options.fade === !1 ? c[b.transitionType] = b.transformType + " " + b.options.speed + "ms " + b.options.cssEase : c[b.transitionType] = "opacity " + b.options.speed + "ms " + b.options.cssEase, b.options.fade === !1 ? b.$slideTrack.css(c) : b.$slides.eq(a).css(c)
    }, b.prototype.autoPlay = function () {
        var a = this;
        a.autoPlayClear(), a.slideCount > a.options.slidesToShow && (a.autoPlayTimer = setInterval(a.autoPlayIterator, a.options.autoplaySpeed))
    }, b.prototype.autoPlayClear = function () {
        var a = this;
        a.autoPlayTimer && clearInterval(a.autoPlayTimer)
    }, b.prototype.autoPlayIterator = function () {
        var a = this,
            b = a.currentSlide + a.options.slidesToScroll;
        a.paused || a.interrupted || a.focussed || (a.options.infinite === !1 && (1 === a.direction && a.currentSlide + 1 === a.slideCount - 1 ? a.direction = 0 : 0 === a.direction && (b = a.currentSlide - a.options.slidesToScroll, a.currentSlide - 1 === 0 && (a.direction = 1))), a.slideHandler(b))
    }, b.prototype.buildArrows = function () {
        var b = this;
        b.options.arrows === !0 && (b.$prevArrow = a(b.options.prevArrow).addClass("slick-arrow"), b.$nextArrow = a(b.options.nextArrow).addClass("slick-arrow"), b.slideCount > b.options.slidesToShow ? (b.$prevArrow.removeClass("slick-hidden").removeAttr("aria-hidden tabindex"), b.$nextArrow.removeClass("slick-hidden").removeAttr("aria-hidden tabindex"), b.htmlExpr.test(b.options.prevArrow) && b.$prevArrow.prependTo(b.options.appendArrows), b.htmlExpr.test(b.options.nextArrow) && b.$nextArrow.appendTo(b.options.appendArrows), b.options.infinite !== !0 && b.$prevArrow.addClass("slick-disabled").attr("aria-disabled", "true")) : b.$prevArrow.add(b.$nextArrow).addClass("slick-hidden").attr({
            "aria-disabled": "true",
            tabindex: "-1"
        }))
    }, b.prototype.buildDots = function () {
        var c, d, b = this;
        if (b.options.dots === !0 && b.slideCount > b.options.slidesToShow) {
            for (b.$slider.addClass("slick-dotted"), d = a("<ul />").addClass(b.options.dotsClass), c = 0; c <= b.getDotCount(); c += 1) d.append(a("<li />").append(b.options.customPaging.call(this, b, c)));
            b.$dots = d.appendTo(b.options.appendDots), b.$dots.find("li").first().addClass("slick-active").attr("aria-hidden", "false")
        }
    }, b.prototype.buildOut = function () {
        var b = this;
        b.$slides = b.$slider.children(b.options.slide + ":not(.slick-cloned)").addClass("slick-slide"), b.slideCount = b.$slides.length, b.$slides.each(function (b, c) {
            a(c).attr("data-slick-index", b).data("originalStyling", a(c).attr("style") || "")
        }), b.$slider.addClass("slick-slider"), b.$slideTrack = 0 === b.slideCount ? a('<div class="slick-track"/>').appendTo(b.$slider) : b.$slides.wrapAll('<div class="slick-track"/>').parent(), b.$list = b.$slideTrack.wrap('<div aria-live="polite" class="slick-list"/>').parent(), b.$slideTrack.css("opacity", 0), (b.options.centerMode === !0 || b.options.swipeToSlide === !0) && (b.options.slidesToScroll = 1), a("img[data-lazy]", b.$slider).not("[src]").addClass("slick-loading"), b.setupInfinite(), b.buildArrows(), b.buildDots(), b.updateDots(), b.setSlideClasses("number" == typeof b.currentSlide ? b.currentSlide : 0), b.options.draggable === !0 && b.$list.addClass("draggable")
    }, b.prototype.buildRows = function () {
        var b, c, d, e, f, g, h, a = this;
        if (e = document.createDocumentFragment(), g = a.$slider.children(), a.options.rows > 1) {
            for (h = a.options.slidesPerRow * a.options.rows, f = Math.ceil(g.length / h), b = 0; f > b; b++) {
                var i = document.createElement("div");
                for (c = 0; c < a.options.rows; c++) {
                    var j = document.createElement("div");
                    for (d = 0; d < a.options.slidesPerRow; d++) {
                        var k = b * h + (c * a.options.slidesPerRow + d);
                        g.get(k) && j.appendChild(g.get(k))
                    }
                    i.appendChild(j)
                }
                e.appendChild(i)
            }
            a.$slider.empty().append(e), a.$slider.children().children().children().css({
                width: 100 / a.options.slidesPerRow + "%",
                display: "inline-block"
            })
        }
    }, b.prototype.checkResponsive = function (b, c) {
        var e, f, g, d = this,
            h = !1,
            i = d.$slider.width(),
            j = window.innerWidth || a(window).width();
        if ("window" === d.respondTo ? g = j : "slider" === d.respondTo ? g = i : "min" === d.respondTo && (g = Math.min(j, i)), d.options.responsive && d.options.responsive.length && null !== d.options.responsive) {
            f = null;
            for (e in d.breakpoints) d.breakpoints.hasOwnProperty(e) && (d.originalSettings.mobileFirst === !1 ? g < d.breakpoints[e] && (f = d.breakpoints[e]) : g > d.breakpoints[e] && (f = d.breakpoints[e]));
            null !== f ? null !== d.activeBreakpoint ? (f !== d.activeBreakpoint || c) && (d.activeBreakpoint = f, "unslick" === d.breakpointSettings[f] ? d.unslick(f) : (d.options = a.extend({}, d.originalSettings, d.breakpointSettings[f]), b === !0 && (d.currentSlide = d.options.initialSlide), d.refresh(b)), h = f) : (d.activeBreakpoint = f, "unslick" === d.breakpointSettings[f] ? d.unslick(f) : (d.options = a.extend({}, d.originalSettings, d.breakpointSettings[f]), b === !0 && (d.currentSlide = d.options.initialSlide), d.refresh(b)), h = f) : null !== d.activeBreakpoint && (d.activeBreakpoint = null, d.options = d.originalSettings, b === !0 && (d.currentSlide = d.options.initialSlide), d.refresh(b), h = f), b || h === !1 || d.$slider.trigger("breakpoint", [d, h])
        }
    }, b.prototype.changeSlide = function (b, c) {
        var f, g, h, d = this,
            e = a(b.currentTarget);
        switch (e.is("a") && b.preventDefault(), e.is("li") || (e = e.closest("li")), h = d.slideCount % d.options.slidesToScroll !== 0, f = h ? 0 : (d.slideCount - d.currentSlide) % d.options.slidesToScroll, b.data.message) {
            case "previous":
                g = 0 === f ? d.options.slidesToScroll : d.options.slidesToShow - f, d.slideCount > d.options.slidesToShow && d.slideHandler(d.currentSlide - g, !1, c);
                break;
            case "next":
                g = 0 === f ? d.options.slidesToScroll : f, d.slideCount > d.options.slidesToShow && d.slideHandler(d.currentSlide + g, !1, c);
                break;
            case "index":
                var i = 0 === b.data.index ? 0 : b.data.index || e.index() * d.options.slidesToScroll;
                d.slideHandler(d.checkNavigable(i), !1, c), e.children().trigger("focus");
                break;
            default:
                return
        }
    }, b.prototype.checkNavigable = function (a) {
        var c, d, b = this;
        if (c = b.getNavigableIndexes(), d = 0, a > c[c.length - 1]) a = c[c.length - 1];
        else
            for (var e in c) {
                if (a < c[e]) {
                    a = d;
                    break
                }
                d = c[e]
            }
        return a
    }, b.prototype.cleanUpEvents = function () {
        var b = this;
        b.options.dots && null !== b.$dots && a("li", b.$dots).off("click.slick", b.changeSlide).off("mouseenter.slick", a.proxy(b.interrupt, b, !0)).off("mouseleave.slick", a.proxy(b.interrupt, b, !1)), b.$slider.off("focus.slick blur.slick"), b.options.arrows === !0 && b.slideCount > b.options.slidesToShow && (b.$prevArrow && b.$prevArrow.off("click.slick", b.changeSlide), b.$nextArrow && b.$nextArrow.off("click.slick", b.changeSlide)), b.$list.off("touchstart.slick mousedown.slick", b.swipeHandler), b.$list.off("touchmove.slick mousemove.slick", b.swipeHandler), b.$list.off("touchend.slick mouseup.slick", b.swipeHandler), b.$list.off("touchcancel.slick mouseleave.slick", b.swipeHandler), b.$list.off("click.slick", b.clickHandler), a(document).off(b.visibilityChange, b.visibility), b.cleanUpSlideEvents(), b.options.accessibility === !0 && b.$list.off("keydown.slick", b.keyHandler), b.options.focusOnSelect === !0 && a(b.$slideTrack).children().off("click.slick", b.selectHandler), a(window).off("orientationchange.slick.slick-" + b.instanceUid, b.orientationChange), a(window).off("resize.slick.slick-" + b.instanceUid, b.resize), a("[draggable!=true]", b.$slideTrack).off("dragstart", b.preventDefault), a(window).off("load.slick.slick-" + b.instanceUid, b.setPosition), a(document).off("ready.slick.slick-" + b.instanceUid, b.setPosition)
    }, b.prototype.cleanUpSlideEvents = function () {
        var b = this;
        b.$list.off("mouseenter.slick", a.proxy(b.interrupt, b, !0)), b.$list.off("mouseleave.slick", a.proxy(b.interrupt, b, !1))
    }, b.prototype.cleanUpRows = function () {
        var b, a = this;
        a.options.rows > 1 && (b = a.$slides.children().children(), b.removeAttr("style"), a.$slider.empty().append(b))
    }, b.prototype.clickHandler = function (a) {
        var b = this;
        b.shouldClick === !1 && (a.stopImmediatePropagation(), a.stopPropagation(), a.preventDefault())
    }, b.prototype.destroy = function (b) {
        var c = this;
        c.autoPlayClear(), c.touchObject = {}, c.cleanUpEvents(), a(".slick-cloned", c.$slider).detach(), c.$dots && c.$dots.remove(), c.$prevArrow && c.$prevArrow.length && (c.$prevArrow.removeClass("slick-disabled slick-arrow slick-hidden").removeAttr("aria-hidden aria-disabled tabindex").css("display", ""), c.htmlExpr.test(c.options.prevArrow) && c.$prevArrow.remove()), c.$nextArrow && c.$nextArrow.length && (c.$nextArrow.removeClass("slick-disabled slick-arrow slick-hidden").removeAttr("aria-hidden aria-disabled tabindex").css("display", ""), c.htmlExpr.test(c.options.nextArrow) && c.$nextArrow.remove()), c.$slides && (c.$slides.removeClass("slick-slide slick-active slick-center slick-visible slick-current").removeAttr("aria-hidden").removeAttr("data-slick-index").each(function () {
            a(this).attr("style", a(this).data("originalStyling"))
        }), c.$slideTrack.children(this.options.slide).detach(), c.$slideTrack.detach(), c.$list.detach(), c.$slider.append(c.$slides)), c.cleanUpRows(), c.$slider.removeClass("slick-slider"), c.$slider.removeClass("slick-initialized"), c.$slider.removeClass("slick-dotted"), c.unslicked = !0, b || c.$slider.trigger("destroy", [c])
    }, b.prototype.disableTransition = function (a) {
        var b = this,
            c = {};
        c[b.transitionType] = "", b.options.fade === !1 ? b.$slideTrack.css(c) : b.$slides.eq(a).css(c)
    }, b.prototype.fadeSlide = function (a, b) {
        var c = this;
        c.cssTransitions === !1 ? (c.$slides.eq(a).css({
            zIndex: c.options.zIndex
        }), c.$slides.eq(a).animate({
            opacity: 1
        }, c.options.speed, c.options.easing, b)) : (c.applyTransition(a), c.$slides.eq(a).css({
            opacity: 1,
            zIndex: c.options.zIndex
        }), b && setTimeout(function () {
            c.disableTransition(a), b.call()
        }, c.options.speed))
    }, b.prototype.fadeSlideOut = function (a) {
        var b = this;
        b.cssTransitions === !1 ? b.$slides.eq(a).animate({
            opacity: 0,
            zIndex: b.options.zIndex - 2
        }, b.options.speed, b.options.easing) : (b.applyTransition(a), b.$slides.eq(a).css({
            opacity: 0,
            zIndex: b.options.zIndex - 2
        }))
    }, b.prototype.filterSlides = b.prototype.slickFilter = function (a) {
        var b = this;
        null !== a && (b.$slidesCache = b.$slides, b.unload(), b.$slideTrack.children(this.options.slide).detach(), b.$slidesCache.filter(a).appendTo(b.$slideTrack), b.reinit())
    }, b.prototype.focusHandler = function () {
        var b = this;
        b.$slider.off("focus.slick blur.slick").on("focus.slick blur.slick", "*:not(.slick-arrow)", function (c) {
            c.stopImmediatePropagation();
            var d = a(this);
            setTimeout(function () {
                b.options.pauseOnFocus && (b.focussed = d.is(":focus"), b.autoPlay())
            }, 0)
        })
    }, b.prototype.getCurrent = b.prototype.slickCurrentSlide = function () {
        var a = this;
        return a.currentSlide
    }, b.prototype.getDotCount = function () {
        var a = this,
            b = 0,
            c = 0,
            d = 0;
        if (a.options.infinite === !0)
            for (; b < a.slideCount;) ++d, b = c + a.options.slidesToScroll, c += a.options.slidesToScroll <= a.options.slidesToShow ? a.options.slidesToScroll : a.options.slidesToShow;
        else if (a.options.centerMode === !0) d = a.slideCount;
        else if (a.options.asNavFor)
            for (; b < a.slideCount;) ++d, b = c + a.options.slidesToScroll, c += a.options.slidesToScroll <= a.options.slidesToShow ? a.options.slidesToScroll : a.options.slidesToShow;
        else d = 1 + Math.ceil((a.slideCount - a.options.slidesToShow) / a.options.slidesToScroll);
        return d - 1
    }, b.prototype.getLeft = function (a) {
        var c, d, f, b = this,
            e = 0;
        return b.slideOffset = 0, d = b.$slides.first().outerHeight(!0), b.options.infinite === !0 ? (b.slideCount > b.options.slidesToShow && (b.slideOffset = b.slideWidth * b.options.slidesToShow * -1, e = d * b.options.slidesToShow * -1), b.slideCount % b.options.slidesToScroll !== 0 && a + b.options.slidesToScroll > b.slideCount && b.slideCount > b.options.slidesToShow && (a > b.slideCount ? (b.slideOffset = (b.options.slidesToShow - (a - b.slideCount)) * b.slideWidth * -1, e = (b.options.slidesToShow - (a - b.slideCount)) * d * -1) : (b.slideOffset = b.slideCount % b.options.slidesToScroll * b.slideWidth * -1, e = b.slideCount % b.options.slidesToScroll * d * -1))) : a + b.options.slidesToShow > b.slideCount && (b.slideOffset = (a + b.options.slidesToShow - b.slideCount) * b.slideWidth, e = (a + b.options.slidesToShow - b.slideCount) * d), b.slideCount <= b.options.slidesToShow && (b.slideOffset = 0, e = 0), b.options.centerMode === !0 && b.options.infinite === !0 ? b.slideOffset += b.slideWidth * Math.floor(b.options.slidesToShow / 2) - b.slideWidth : b.options.centerMode === !0 && (b.slideOffset = 0, b.slideOffset += b.slideWidth * Math.floor(b.options.slidesToShow / 2)), c = b.options.vertical === !1 ? a * b.slideWidth * -1 + b.slideOffset : a * d * -1 + e, b.options.variableWidth === !0 && (f = b.slideCount <= b.options.slidesToShow || b.options.infinite === !1 ? b.$slideTrack.children(".slick-slide").eq(a) : b.$slideTrack.children(".slick-slide").eq(a + b.options.slidesToShow), c = b.options.rtl === !0 ? f[0] ? -1 * (b.$slideTrack.width() - f[0].offsetLeft - f.width()) : 0 : f[0] ? -1 * f[0].offsetLeft : 0, b.options.centerMode === !0 && (f = b.slideCount <= b.options.slidesToShow || b.options.infinite === !1 ? b.$slideTrack.children(".slick-slide").eq(a) : b.$slideTrack.children(".slick-slide").eq(a + b.options.slidesToShow + 1), c = b.options.rtl === !0 ? f[0] ? -1 * (b.$slideTrack.width() - f[0].offsetLeft - f.width()) : 0 : f[0] ? -1 * f[0].offsetLeft : 0, c += (b.$list.width() - f.outerWidth()) / 2)), c
    }, b.prototype.getOption = b.prototype.slickGetOption = function (a) {
        var b = this;
        return b.options[a]
    }, b.prototype.getNavigableIndexes = function () {
        var e, a = this,
            b = 0,
            c = 0,
            d = [];
        for (a.options.infinite === !1 ? e = a.slideCount : (b = -1 * a.options.slidesToScroll, c = -1 * a.options.slidesToScroll, e = 2 * a.slideCount); e > b;) d.push(b), b = c + a.options.slidesToScroll, c += a.options.slidesToScroll <= a.options.slidesToShow ? a.options.slidesToScroll : a.options.slidesToShow;
        return d
    }, b.prototype.getSlick = function () {
        return this
    }, b.prototype.getSlideCount = function () {
        var c, d, e, b = this;
        return e = b.options.centerMode === !0 ? b.slideWidth * Math.floor(b.options.slidesToShow / 2) : 0, b.options.swipeToSlide === !0 ? (b.$slideTrack.find(".slick-slide").each(function (c, f) {
            return f.offsetLeft - e + a(f).outerWidth() / 2 > -1 * b.swipeLeft ? (d = f, !1) : void 0
        }), c = Math.abs(a(d).attr("data-slick-index") - b.currentSlide) || 1) : b.options.slidesToScroll
    }, b.prototype.goTo = b.prototype.slickGoTo = function (a, b) {
        var c = this;
        c.changeSlide({
            data: {
                message: "index",
                index: parseInt(a)
            }
        }, b)
    }, b.prototype.init = function (b) {
        var c = this;
        a(c.$slider).hasClass("slick-initialized") || (a(c.$slider).addClass("slick-initialized"), c.buildRows(), c.buildOut(), c.setProps(), c.startLoad(), c.loadSlider(), c.initializeEvents(), c.updateArrows(), c.updateDots(), c.checkResponsive(!0), c.focusHandler()), b && c.$slider.trigger("init", [c]), c.options.accessibility === !0 && c.initADA(), c.options.autoplay && (c.paused = !1, c.autoPlay())
    }, b.prototype.initADA = function () {
        var b = this;
        b.$slides.add(b.$slideTrack.find(".slick-cloned")).attr({
            "aria-hidden": "true",
            tabindex: "-1"
        }).find("a, input, button, select").attr({
            tabindex: "-1"
        }), b.$slideTrack.attr("role", "listbox"), b.$slides.not(b.$slideTrack.find(".slick-cloned")).each(function (c) {
            a(this).attr({
                role: "option",
                "aria-describedby": "slick-slide" + b.instanceUid + c
            })
        }), null !== b.$dots && b.$dots.attr("role", "tablist").find("li").each(function (c) {
            a(this).attr({
                role: "presentation",
                "aria-selected": "false",
                "aria-controls": "navigation" + b.instanceUid + c,
                id: "slick-slide" + b.instanceUid + c
            })
        }).first().attr("aria-selected", "true").end().find("button").attr("role", "button").end().closest("div").attr("role", "toolbar"), b.activateADA()
    }, b.prototype.initArrowEvents = function () {
        var a = this;
        a.options.arrows === !0 && a.slideCount > a.options.slidesToShow && (a.$prevArrow.off("click.slick").on("click.slick", {
            message: "previous"
        }, a.changeSlide), a.$nextArrow.off("click.slick").on("click.slick", {
            message: "next"
        }, a.changeSlide))
    }, b.prototype.initDotEvents = function () {
        var b = this;
        b.options.dots === !0 && b.slideCount > b.options.slidesToShow && a("li", b.$dots).on("click.slick", {
            message: "index"
        }, b.changeSlide), b.options.dots === !0 && b.options.pauseOnDotsHover === !0 && a("li", b.$dots).on("mouseenter.slick", a.proxy(b.interrupt, b, !0)).on("mouseleave.slick", a.proxy(b.interrupt, b, !1))
    }, b.prototype.initSlideEvents = function () {
        var b = this;
        b.options.pauseOnHover && (b.$list.on("mouseenter.slick", a.proxy(b.interrupt, b, !0)), b.$list.on("mouseleave.slick", a.proxy(b.interrupt, b, !1)))
    }, b.prototype.initializeEvents = function () {
        var b = this;
        b.initArrowEvents(), b.initDotEvents(), b.initSlideEvents(), b.$list.on("touchstart.slick mousedown.slick", {
            action: "start"
        }, b.swipeHandler), b.$list.on("touchmove.slick mousemove.slick", {
            action: "move"
        }, b.swipeHandler), b.$list.on("touchend.slick mouseup.slick", {
            action: "end"
        }, b.swipeHandler), b.$list.on("touchcancel.slick mouseleave.slick", {
            action: "end"
        }, b.swipeHandler), b.$list.on("click.slick", b.clickHandler), a(document).on(b.visibilityChange, a.proxy(b.visibility, b)), b.options.accessibility === !0 && b.$list.on("keydown.slick", b.keyHandler), b.options.focusOnSelect === !0 && a(b.$slideTrack).children().on("click.slick", b.selectHandler), a(window).on("orientationchange.slick.slick-" + b.instanceUid, a.proxy(b.orientationChange, b)), a(window).on("resize.slick.slick-" + b.instanceUid, a.proxy(b.resize, b)), a("[draggable!=true]", b.$slideTrack).on("dragstart", b.preventDefault), a(window).on("load.slick.slick-" + b.instanceUid, b.setPosition), a(document).on("ready.slick.slick-" + b.instanceUid, b.setPosition)
    }, b.prototype.initUI = function () {
        var a = this;
        a.options.arrows === !0 && a.slideCount > a.options.slidesToShow && (a.$prevArrow.show(), a.$nextArrow.show()), a.options.dots === !0 && a.slideCount > a.options.slidesToShow && a.$dots.show()
    }, b.prototype.keyHandler = function (a) {
        var b = this;
        a.target.tagName.match("TEXTAREA|INPUT|SELECT") || (37 === a.keyCode && b.options.accessibility === !0 ? b.changeSlide({
            data: {
                message: b.options.rtl === !0 ? "next" : "previous"
            }
        }) : 39 === a.keyCode && b.options.accessibility === !0 && b.changeSlide({
            data: {
                message: b.options.rtl === !0 ? "previous" : "next"
            }
        }))
    }, b.prototype.lazyLoad = function () {
        function g(c) {
            a("img[data-lazy]", c).each(function () {
                var c = a(this),
                    d = a(this).attr("data-lazy"),
                    e = document.createElement("img");
                e.onload = function () {
                    c.animate({
                        opacity: 0
                    }, 100, function () {
                        c.attr("src", d).animate({
                            opacity: 1
                        }, 200, function () {
                            c.removeAttr("data-lazy").removeClass("slick-loading")
                        }), b.$slider.trigger("lazyLoaded", [b, c, d])
                    })
                }, e.onerror = function () {
                    c.removeAttr("data-lazy").removeClass("slick-loading").addClass("slick-lazyload-error"), b.$slider.trigger("lazyLoadError", [b, c, d])
                }, e.src = d
            })
        }
        var c, d, e, f, b = this;
        b.options.centerMode === !0 ? b.options.infinite === !0 ? (e = b.currentSlide + (b.options.slidesToShow / 2 + 1), f = e + b.options.slidesToShow + 2) : (e = Math.max(0, b.currentSlide - (b.options.slidesToShow / 2 + 1)), f = 2 + (b.options.slidesToShow / 2 + 1) + b.currentSlide) : (e = b.options.infinite ? b.options.slidesToShow + b.currentSlide : b.currentSlide, f = Math.ceil(e + b.options.slidesToShow), b.options.fade === !0 && (e > 0 && e--, f <= b.slideCount && f++)), c = b.$slider.find(".slick-slide").slice(e, f), g(c), b.slideCount <= b.options.slidesToShow ? (d = b.$slider.find(".slick-slide"), g(d)) : b.currentSlide >= b.slideCount - b.options.slidesToShow ? (d = b.$slider.find(".slick-cloned").slice(0, b.options.slidesToShow), g(d)) : 0 === b.currentSlide && (d = b.$slider.find(".slick-cloned").slice(-1 * b.options.slidesToShow), g(d))
    }, b.prototype.loadSlider = function () {
        var a = this;
        a.setPosition(), a.$slideTrack.css({
            opacity: 1
        }), a.$slider.removeClass("slick-loading"), a.initUI(), "progressive" === a.options.lazyLoad && a.progressiveLazyLoad()
    }, b.prototype.next = b.prototype.slickNext = function () {
        var a = this;
        a.changeSlide({
            data: {
                message: "next"
            }
        })
    }, b.prototype.orientationChange = function () {
        var a = this;
        a.checkResponsive(), a.setPosition()
    }, b.prototype.pause = b.prototype.slickPause = function () {
        var a = this;
        a.autoPlayClear(), a.paused = !0
    }, b.prototype.play = b.prototype.slickPlay = function () {
        var a = this;
        a.autoPlay(), a.options.autoplay = !0, a.paused = !1, a.focussed = !1, a.interrupted = !1
    }, b.prototype.postSlide = function (a) {
        var b = this;
        b.unslicked || (b.$slider.trigger("afterChange", [b, a]), b.animating = !1, b.setPosition(), b.swipeLeft = null, b.options.autoplay && b.autoPlay(), b.options.accessibility === !0 && b.initADA())
    }, b.prototype.prev = b.prototype.slickPrev = function () {
        var a = this;
        a.changeSlide({
            data: {
                message: "previous"
            }
        })
    }, b.prototype.preventDefault = function (a) {
        a.preventDefault()
    }, b.prototype.progressiveLazyLoad = function (b) {
        b = b || 1;
        var e, f, g, c = this,
            d = a("img[data-lazy]", c.$slider);
        d.length ? (e = d.first(), f = e.attr("data-lazy"), g = document.createElement("img"), g.onload = function () {
            e.attr("src", f).removeAttr("data-lazy").removeClass("slick-loading"), c.options.adaptiveHeight === !0 && c.setPosition(), c.$slider.trigger("lazyLoaded", [c, e, f]), c.progressiveLazyLoad()
        }, g.onerror = function () {
            3 > b ? setTimeout(function () {
                c.progressiveLazyLoad(b + 1)
            }, 500) : (e.removeAttr("data-lazy").removeClass("slick-loading").addClass("slick-lazyload-error"), c.$slider.trigger("lazyLoadError", [c, e, f]), c.progressiveLazyLoad())
        }, g.src = f) : c.$slider.trigger("allImagesLoaded", [c])
    }, b.prototype.refresh = function (b) {
        var d, e, c = this;
        e = c.slideCount - c.options.slidesToShow, !c.options.infinite && c.currentSlide > e && (c.currentSlide = e), c.slideCount <= c.options.slidesToShow && (c.currentSlide = 0), d = c.currentSlide, c.destroy(!0), a.extend(c, c.initials, {
            currentSlide: d
        }), c.init(), b || c.changeSlide({
            data: {
                message: "index",
                index: d
            }
        }, !1)
    }, b.prototype.registerBreakpoints = function () {
        var c, d, e, b = this,
            f = b.options.responsive || null;
        if ("array" === a.type(f) && f.length) {
            b.respondTo = b.options.respondTo || "window";
            for (c in f)
                if (e = b.breakpoints.length - 1, d = f[c].breakpoint, f.hasOwnProperty(c)) {
                    for (; e >= 0;) b.breakpoints[e] && b.breakpoints[e] === d && b.breakpoints.splice(e, 1), e--;
                    b.breakpoints.push(d), b.breakpointSettings[d] = f[c].settings
                }
            b.breakpoints.sort(function (a, c) {
                return b.options.mobileFirst ? a - c : c - a
            })
        }
    }, b.prototype.reinit = function () {
        var b = this;
        b.$slides = b.$slideTrack.children(b.options.slide).addClass("slick-slide"), b.slideCount = b.$slides.length, b.currentSlide >= b.slideCount && 0 !== b.currentSlide && (b.currentSlide = b.currentSlide - b.options.slidesToScroll), b.slideCount <= b.options.slidesToShow && (b.currentSlide = 0), b.registerBreakpoints(), b.setProps(), b.setupInfinite(), b.buildArrows(), b.updateArrows(), b.initArrowEvents(), b.buildDots(), b.updateDots(), b.initDotEvents(), b.cleanUpSlideEvents(), b.initSlideEvents(), b.checkResponsive(!1, !0), b.options.focusOnSelect === !0 && a(b.$slideTrack).children().on("click.slick", b.selectHandler), b.setSlideClasses("number" == typeof b.currentSlide ? b.currentSlide : 0), b.setPosition(), b.focusHandler(), b.paused = !b.options.autoplay, b.autoPlay(), b.$slider.trigger("reInit", [b])
    }, b.prototype.resize = function () {
        var b = this;
        a(window).width() !== b.windowWidth && (clearTimeout(b.windowDelay), b.windowDelay = window.setTimeout(function () {
            b.windowWidth = a(window).width(), b.checkResponsive(), b.unslicked || b.setPosition()
        }, 50))
    }, b.prototype.removeSlide = b.prototype.slickRemove = function (a, b, c) {
        var d = this;
        return "boolean" == typeof a ? (b = a, a = b === !0 ? 0 : d.slideCount - 1) : a = b === !0 ? --a : a, d.slideCount < 1 || 0 > a || a > d.slideCount - 1 ? !1 : (d.unload(), c === !0 ? d.$slideTrack.children().remove() : d.$slideTrack.children(this.options.slide).eq(a).remove(), d.$slides = d.$slideTrack.children(this.options.slide), d.$slideTrack.children(this.options.slide).detach(), d.$slideTrack.append(d.$slides), d.$slidesCache = d.$slides, void d.reinit())
    }, b.prototype.setCSS = function (a) {
        var d, e, b = this,
            c = {};
        b.options.rtl === !0 && (a = -a), d = "left" == b.positionProp ? Math.ceil(a) + "px" : "0px", e = "top" == b.positionProp ? Math.ceil(a) + "px" : "0px", c[b.positionProp] = a, b.transformsEnabled === !1 ? b.$slideTrack.css(c) : (c = {}, b.cssTransitions === !1 ? (c[b.animType] = "translate(" + d + ", " + e + ")", b.$slideTrack.css(c)) : (c[b.animType] = "translate3d(" + d + ", " + e + ", 0px)", b.$slideTrack.css(c)))
    }, b.prototype.setDimensions = function () {
        var a = this;
        a.options.vertical === !1 ? a.options.centerMode === !0 && a.$list.css({
            padding: "0px " + a.options.centerPadding
        }) : (a.$list.height(a.$slides.first().outerHeight(!0) * a.options.slidesToShow), a.options.centerMode === !0 && a.$list.css({
            padding: a.options.centerPadding + " 0px"
        })), a.listWidth = a.$list.width(), a.listHeight = a.$list.height(), a.options.vertical === !1 && a.options.variableWidth === !1 ? (a.slideWidth = Math.ceil(a.listWidth / a.options.slidesToShow), a.$slideTrack.width(Math.ceil(a.slideWidth * a.$slideTrack.children(".slick-slide").length))) : a.options.variableWidth === !0 ? a.$slideTrack.width(5e3 * a.slideCount) : (a.slideWidth = Math.ceil(a.listWidth), a.$slideTrack.height(Math.ceil(a.$slides.first().outerHeight(!0) * a.$slideTrack.children(".slick-slide").length)));
        var b = a.$slides.first().outerWidth(!0) - a.$slides.first().width();
        a.options.variableWidth === !1 && a.$slideTrack.children(".slick-slide").width(a.slideWidth - b)
    }, b.prototype.setFade = function () {
        var c, b = this;
        b.$slides.each(function (d, e) {
            c = b.slideWidth * d * -1, b.options.rtl === !0 ? a(e).css({
                position: "relative",
                right: c,
                top: 0,
                zIndex: b.options.zIndex - 2,
                opacity: 0
            }) : a(e).css({
                position: "relative",
                left: c,
                top: 0,
                zIndex: b.options.zIndex - 2,
                opacity: 0
            })
        }), b.$slides.eq(b.currentSlide).css({
            zIndex: b.options.zIndex - 1,
            opacity: 1
        })
    }, b.prototype.setHeight = function () {
        var a = this;
        if (1 === a.options.slidesToShow && a.options.adaptiveHeight === !0 && a.options.vertical === !1) {
            var b = a.$slides.eq(a.currentSlide).outerHeight(!0);
            a.$list.css("height", b)
        }
    }, b.prototype.setOption = b.prototype.slickSetOption = function () {
        var c, d, e, f, h, b = this,
            g = !1;
        if ("object" === a.type(arguments[0]) ? (e = arguments[0], g = arguments[1], h = "multiple") : "string" === a.type(arguments[0]) && (e = arguments[0], f = arguments[1], g = arguments[2], "responsive" === arguments[0] && "array" === a.type(arguments[1]) ? h = "responsive" : "undefined" != typeof arguments[1] && (h = "single")), "single" === h) b.options[e] = f;
        else if ("multiple" === h) a.each(e, function (a, c) {
            b.options[a] = c
        });
        else if ("responsive" === h)
            for (d in f)
                if ("array" !== a.type(b.options.responsive)) b.options.responsive = [f[d]];
                else {
                    for (c = b.options.responsive.length - 1; c >= 0;) b.options.responsive[c].breakpoint === f[d].breakpoint && b.options.responsive.splice(c, 1), c--;
                    b.options.responsive.push(f[d])
                }
        g && (b.unload(), b.reinit())
    }, b.prototype.setPosition = function () {
        var a = this;
        a.setDimensions(), a.setHeight(), a.options.fade === !1 ? a.setCSS(a.getLeft(a.currentSlide)) : a.setFade(), a.$slider.trigger("setPosition", [a])
    }, b.prototype.setProps = function () {
        var a = this,
            b = document.body.style;
        a.positionProp = a.options.vertical === !0 ? "top" : "left", "top" === a.positionProp ? a.$slider.addClass("slick-vertical") : a.$slider.removeClass("slick-vertical"), (void 0 !== b.WebkitTransition || void 0 !== b.MozTransition || void 0 !== b.msTransition) && a.options.useCSS === !0 && (a.cssTransitions = !0), a.options.fade && ("number" == typeof a.options.zIndex ? a.options.zIndex < 3 && (a.options.zIndex = 3) : a.options.zIndex = a.defaults.zIndex), void 0 !== b.OTransform && (a.animType = "OTransform", a.transformType = "-o-transform", a.transitionType = "OTransition", void 0 === b.perspectiveProperty && void 0 === b.webkitPerspective && (a.animType = !1)), void 0 !== b.MozTransform && (a.animType = "MozTransform", a.transformType = "-moz-transform", a.transitionType = "MozTransition", void 0 === b.perspectiveProperty && void 0 === b.MozPerspective && (a.animType = !1)), void 0 !== b.webkitTransform && (a.animType = "webkitTransform", a.transformType = "-webkit-transform", a.transitionType = "webkitTransition", void 0 === b.perspectiveProperty && void 0 === b.webkitPerspective && (a.animType = !1)), void 0 !== b.msTransform && (a.animType = "msTransform", a.transformType = "-ms-transform", a.transitionType = "msTransition", void 0 === b.msTransform && (a.animType = !1)), void 0 !== b.transform && a.animType !== !1 && (a.animType = "transform", a.transformType = "transform", a.transitionType = "transition"), a.transformsEnabled = a.options.useTransform && null !== a.animType && a.animType !== !1
    }, b.prototype.setSlideClasses = function (a) {
        var c, d, e, f, b = this;
        d = b.$slider.find(".slick-slide").removeClass("slick-active slick-center slick-current").attr("aria-hidden", "true"), b.$slides.eq(a).addClass("slick-current"), b.options.centerMode === !0 ? (c = Math.floor(b.options.slidesToShow / 2), b.options.infinite === !0 && (a >= c && a <= b.slideCount - 1 - c ? b.$slides.slice(a - c, a + c + 1).addClass("slick-active").attr("aria-hidden", "false") : (e = b.options.slidesToShow + a,
            d.slice(e - c + 1, e + c + 2).addClass("slick-active").attr("aria-hidden", "false")), 0 === a ? d.eq(d.length - 1 - b.options.slidesToShow).addClass("slick-center") : a === b.slideCount - 1 && d.eq(b.options.slidesToShow).addClass("slick-center")), b.$slides.eq(a).addClass("slick-center")) : a >= 0 && a <= b.slideCount - b.options.slidesToShow ? b.$slides.slice(a, a + b.options.slidesToShow).addClass("slick-active").attr("aria-hidden", "false") : d.length <= b.options.slidesToShow ? d.addClass("slick-active").attr("aria-hidden", "false") : (f = b.slideCount % b.options.slidesToShow, e = b.options.infinite === !0 ? b.options.slidesToShow + a : a, b.options.slidesToShow == b.options.slidesToScroll && b.slideCount - a < b.options.slidesToShow ? d.slice(e - (b.options.slidesToShow - f), e + f).addClass("slick-active").attr("aria-hidden", "false") : d.slice(e, e + b.options.slidesToShow).addClass("slick-active").attr("aria-hidden", "false")), "ondemand" === b.options.lazyLoad && b.lazyLoad()
    }, b.prototype.setupInfinite = function () {
        var c, d, e, b = this;
        if (b.options.fade === !0 && (b.options.centerMode = !1), b.options.infinite === !0 && b.options.fade === !1 && (d = null, b.slideCount > b.options.slidesToShow)) {
            for (e = b.options.centerMode === !0 ? b.options.slidesToShow + 1 : b.options.slidesToShow, c = b.slideCount; c > b.slideCount - e; c -= 1) d = c - 1, a(b.$slides[d]).clone(!0).attr("id", "").attr("data-slick-index", d - b.slideCount).prependTo(b.$slideTrack).addClass("slick-cloned");
            for (c = 0; e > c; c += 1) d = c, a(b.$slides[d]).clone(!0).attr("id", "").attr("data-slick-index", d + b.slideCount).appendTo(b.$slideTrack).addClass("slick-cloned");
            b.$slideTrack.find(".slick-cloned").find("[id]").each(function () {
                a(this).attr("id", "")
            })
        }
    }, b.prototype.interrupt = function (a) {
        var b = this;
        a || b.autoPlay(), b.interrupted = a
    }, b.prototype.selectHandler = function (b) {
        var c = this,
            d = a(b.target).is(".slick-slide") ? a(b.target) : a(b.target).parents(".slick-slide"),
            e = parseInt(d.attr("data-slick-index"));
        return e || (e = 0), c.slideCount <= c.options.slidesToShow ? (c.setSlideClasses(e), void c.asNavFor(e)) : void c.slideHandler(e)
    }, b.prototype.slideHandler = function (a, b, c) {
        var d, e, f, g, j, h = null,
            i = this;
        return b = b || !1, i.animating === !0 && i.options.waitForAnimate === !0 || i.options.fade === !0 && i.currentSlide === a || i.slideCount <= i.options.slidesToShow ? void 0 : (b === !1 && i.asNavFor(a), d = a, h = i.getLeft(d), g = i.getLeft(i.currentSlide), i.currentLeft = null === i.swipeLeft ? g : i.swipeLeft, i.options.infinite === !1 && i.options.centerMode === !1 && (0 > a || a > i.getDotCount() * i.options.slidesToScroll) ? void(i.options.fade === !1 && (d = i.currentSlide, c !== !0 ? i.animateSlide(g, function () {
            i.postSlide(d)
        }) : i.postSlide(d))) : i.options.infinite === !1 && i.options.centerMode === !0 && (0 > a || a > i.slideCount - i.options.slidesToScroll) ? void(i.options.fade === !1 && (d = i.currentSlide, c !== !0 ? i.animateSlide(g, function () {
            i.postSlide(d)
        }) : i.postSlide(d))) : (i.options.autoplay && clearInterval(i.autoPlayTimer), e = 0 > d ? i.slideCount % i.options.slidesToScroll !== 0 ? i.slideCount - i.slideCount % i.options.slidesToScroll : i.slideCount + d : d >= i.slideCount ? i.slideCount % i.options.slidesToScroll !== 0 ? 0 : d - i.slideCount : d, i.animating = !0, i.$slider.trigger("beforeChange", [i, i.currentSlide, e]), f = i.currentSlide, i.currentSlide = e, i.setSlideClasses(i.currentSlide), i.options.asNavFor && (j = i.getNavTarget(), j = j.slick("getSlick"), j.slideCount <= j.options.slidesToShow && j.setSlideClasses(i.currentSlide)), i.updateDots(), i.updateArrows(), i.options.fade === !0 ? (c !== !0 ? (i.fadeSlideOut(f), i.fadeSlide(e, function () {
            i.postSlide(e)
        })) : i.postSlide(e), void i.animateHeight()) : void(c !== !0 ? i.animateSlide(h, function () {
            i.postSlide(e)
        }) : i.postSlide(e))))
    }, b.prototype.startLoad = function () {
        var a = this;
        a.options.arrows === !0 && a.slideCount > a.options.slidesToShow && (a.$prevArrow.hide(), a.$nextArrow.hide()), a.options.dots === !0 && a.slideCount > a.options.slidesToShow && a.$dots.hide(), a.$slider.addClass("slick-loading")
    }, b.prototype.swipeDirection = function () {
        var a, b, c, d, e = this;
        return a = e.touchObject.startX - e.touchObject.curX, b = e.touchObject.startY - e.touchObject.curY, c = Math.atan2(b, a), d = Math.round(180 * c / Math.PI), 0 > d && (d = 360 - Math.abs(d)), 45 >= d && d >= 0 ? e.options.rtl === !1 ? "left" : "right" : 360 >= d && d >= 315 ? e.options.rtl === !1 ? "left" : "right" : d >= 135 && 225 >= d ? e.options.rtl === !1 ? "right" : "left" : e.options.verticalSwiping === !0 ? d >= 35 && 135 >= d ? "down" : "up" : "vertical"
    }, b.prototype.swipeEnd = function (a) {
        var c, d, b = this;
        if (b.dragging = !1, b.interrupted = !1, b.shouldClick = b.touchObject.swipeLength > 10 ? !1 : !0, void 0 === b.touchObject.curX) return !1;
        if (b.touchObject.edgeHit === !0 && b.$slider.trigger("edge", [b, b.swipeDirection()]), b.touchObject.swipeLength >= b.touchObject.minSwipe) {
            switch (d = b.swipeDirection()) {
                case "left":
                case "down":
                    c = b.options.swipeToSlide ? b.checkNavigable(b.currentSlide + b.getSlideCount()) : b.currentSlide + b.getSlideCount(), b.currentDirection = 0;
                    break;
                case "right":
                case "up":
                    c = b.options.swipeToSlide ? b.checkNavigable(b.currentSlide - b.getSlideCount()) : b.currentSlide - b.getSlideCount(), b.currentDirection = 1
            }
            "vertical" != d && (b.slideHandler(c), b.touchObject = {}, b.$slider.trigger("swipe", [b, d]))
        } else b.touchObject.startX !== b.touchObject.curX && (b.slideHandler(b.currentSlide), b.touchObject = {})
    }, b.prototype.swipeHandler = function (a) {
        var b = this;
        if (!(b.options.swipe === !1 || "ontouchend" in document && b.options.swipe === !1 || b.options.draggable === !1 && -1 !== a.type.indexOf("mouse"))) switch (b.touchObject.fingerCount = a.originalEvent && void 0 !== a.originalEvent.touches ? a.originalEvent.touches.length : 1, b.touchObject.minSwipe = b.listWidth / b.options.touchThreshold, b.options.verticalSwiping === !0 && (b.touchObject.minSwipe = b.listHeight / b.options.touchThreshold), a.data.action) {
            case "start":
                b.swipeStart(a);
                break;
            case "move":
                b.swipeMove(a);
                break;
            case "end":
                b.swipeEnd(a)
        }
    }, b.prototype.swipeMove = function (a) {
        var d, e, f, g, h, b = this;
        return h = void 0 !== a.originalEvent ? a.originalEvent.touches : null, !b.dragging || h && 1 !== h.length ? !1 : (d = b.getLeft(b.currentSlide), b.touchObject.curX = void 0 !== h ? h[0].pageX : a.clientX, b.touchObject.curY = void 0 !== h ? h[0].pageY : a.clientY, b.touchObject.swipeLength = Math.round(Math.sqrt(Math.pow(b.touchObject.curX - b.touchObject.startX, 2))), b.options.verticalSwiping === !0 && (b.touchObject.swipeLength = Math.round(Math.sqrt(Math.pow(b.touchObject.curY - b.touchObject.startY, 2)))), e = b.swipeDirection(), "vertical" !== e ? (void 0 !== a.originalEvent && b.touchObject.swipeLength > 4 && a.preventDefault(), g = (b.options.rtl === !1 ? 1 : -1) * (b.touchObject.curX > b.touchObject.startX ? 1 : -1), b.options.verticalSwiping === !0 && (g = b.touchObject.curY > b.touchObject.startY ? 1 : -1), f = b.touchObject.swipeLength, b.touchObject.edgeHit = !1, b.options.infinite === !1 && (0 === b.currentSlide && "right" === e || b.currentSlide >= b.getDotCount() && "left" === e) && (f = b.touchObject.swipeLength * b.options.edgeFriction, b.touchObject.edgeHit = !0), b.options.vertical === !1 ? b.swipeLeft = d + f * g : b.swipeLeft = d + f * (b.$list.height() / b.listWidth) * g, b.options.verticalSwiping === !0 && (b.swipeLeft = d + f * g), b.options.fade === !0 || b.options.touchMove === !1 ? !1 : b.animating === !0 ? (b.swipeLeft = null, !1) : void b.setCSS(b.swipeLeft)) : void 0)
    }, b.prototype.swipeStart = function (a) {
        var c, b = this;
        return b.interrupted = !0, 1 !== b.touchObject.fingerCount || b.slideCount <= b.options.slidesToShow ? (b.touchObject = {}, !1) : (void 0 !== a.originalEvent && void 0 !== a.originalEvent.touches && (c = a.originalEvent.touches[0]), b.touchObject.startX = b.touchObject.curX = void 0 !== c ? c.pageX : a.clientX, b.touchObject.startY = b.touchObject.curY = void 0 !== c ? c.pageY : a.clientY, void(b.dragging = !0))
    }, b.prototype.unfilterSlides = b.prototype.slickUnfilter = function () {
        var a = this;
        null !== a.$slidesCache && (a.unload(), a.$slideTrack.children(this.options.slide).detach(), a.$slidesCache.appendTo(a.$slideTrack), a.reinit())
    }, b.prototype.unload = function () {
        var b = this;
        a(".slick-cloned", b.$slider).remove(), b.$dots && b.$dots.remove(), b.$prevArrow && b.htmlExpr.test(b.options.prevArrow) && b.$prevArrow.remove(), b.$nextArrow && b.htmlExpr.test(b.options.nextArrow) && b.$nextArrow.remove(), b.$slides.removeClass("slick-slide slick-active slick-visible slick-current").attr("aria-hidden", "true").css("width", "")
    }, b.prototype.unslick = function (a) {
        var b = this;
        b.$slider.trigger("unslick", [b, a]), b.destroy()
    }, b.prototype.updateArrows = function () {
        var b, a = this;
        b = Math.floor(a.options.slidesToShow / 2), a.options.arrows === !0 && a.slideCount > a.options.slidesToShow && !a.options.infinite && (a.$prevArrow.removeClass("slick-disabled").attr("aria-disabled", "false"), a.$nextArrow.removeClass("slick-disabled").attr("aria-disabled", "false"), 0 === a.currentSlide ? (a.$prevArrow.addClass("slick-disabled").attr("aria-disabled", "true"), a.$nextArrow.removeClass("slick-disabled").attr("aria-disabled", "false")) : a.currentSlide >= a.slideCount - a.options.slidesToShow && a.options.centerMode === !1 ? (a.$nextArrow.addClass("slick-disabled").attr("aria-disabled", "true"), a.$prevArrow.removeClass("slick-disabled").attr("aria-disabled", "false")) : a.currentSlide >= a.slideCount - 1 && a.options.centerMode === !0 && (a.$nextArrow.addClass("slick-disabled").attr("aria-disabled", "true"), a.$prevArrow.removeClass("slick-disabled").attr("aria-disabled", "false")))
    }, b.prototype.updateDots = function () {
        var a = this;
        null !== a.$dots && (a.$dots.find("li").removeClass("slick-active").attr("aria-hidden", "true"), a.$dots.find("li").eq(Math.floor(a.currentSlide / a.options.slidesToScroll)).addClass("slick-active").attr("aria-hidden", "false"))
    }, b.prototype.visibility = function () {
        var a = this;
        a.options.autoplay && (document[a.hidden] ? a.interrupted = !0 : a.interrupted = !1)
    }, a.fn.slick = function () {
        var f, g, a = this,
            c = arguments[0],
            d = Array.prototype.slice.call(arguments, 1),
            e = a.length;
        for (f = 0; e > f; f++)
            if ("object" == typeof c || "undefined" == typeof c ? a[f].slick = new b(a[f], c) : g = a[f].slick[c].apply(a[f].slick, d), "undefined" != typeof g) return g;
        return a
    }
});


/*!
 * Isotope PACKAGED v3.0.4
 *
 * Licensed GPLv3 for open source use
 * or Isotope Commercial License for commercial use
 *
 * http://isotope.metafizzy.co
 * Copyright 2017 Metafizzy
 */

! function (t, e) {
    "function" == typeof define && define.amd ? define("jquery-bridget/jquery-bridget", ["jquery"], function (i) {
        return e(t, i)
    }) : "object" == typeof module && module.exports ? module.exports = e(t, require("jquery")) : t.jQueryBridget = e(t, t.jQuery)
}(window, function (t, e) {
    "use strict";

    function i(i, s, a) {
        function u(t, e, o) {
            var n, s = "$()." + i + '("' + e + '")';
            return t.each(function (t, u) {
                var h = a.data(u, i);
                if (!h) return void r(i + " not initialized. Cannot call methods, i.e. " + s);
                var d = h[e];
                if (!d || "_" == e.charAt(0)) return void r(s + " is not a valid method");
                var l = d.apply(h, o);
                n = void 0 === n ? l : n
            }), void 0 !== n ? n : t
        }

        function h(t, e) {
            t.each(function (t, o) {
                var n = a.data(o, i);
                n ? (n.option(e), n._init()) : (n = new s(o, e), a.data(o, i, n))
            })
        }
        a = a || e || t.jQuery, a && (s.prototype.option || (s.prototype.option = function (t) {
            a.isPlainObject(t) && (this.options = a.extend(!0, this.options, t))
        }), a.fn[i] = function (t) {
            if ("string" == typeof t) {
                var e = n.call(arguments, 1);
                return u(this, t, e)
            }
            return h(this, t), this
        }, o(a))
    }

    function o(t) {
        !t || t && t.bridget || (t.bridget = i)
    }
    var n = Array.prototype.slice,
        s = t.console,
        r = "undefined" == typeof s ? function () {} : function (t) {
            s.error(t)
        };
    return o(e || t.jQuery), i
}),
function (t, e) {
    "function" == typeof define && define.amd ? define("ev-emitter/ev-emitter", e) : "object" == typeof module && module.exports ? module.exports = e() : t.EvEmitter = e()
}("undefined" != typeof window ? window : this, function () {
    function t() {}
    var e = t.prototype;
    return e.on = function (t, e) {
        if (t && e) {
            var i = this._events = this._events || {},
                o = i[t] = i[t] || [];
            return o.indexOf(e) == -1 && o.push(e), this
        }
    }, e.once = function (t, e) {
        if (t && e) {
            this.on(t, e);
            var i = this._onceEvents = this._onceEvents || {},
                o = i[t] = i[t] || {};
            return o[e] = !0, this
        }
    }, e.off = function (t, e) {
        var i = this._events && this._events[t];
        if (i && i.length) {
            var o = i.indexOf(e);
            return o != -1 && i.splice(o, 1), this
        }
    }, e.emitEvent = function (t, e) {
        var i = this._events && this._events[t];
        if (i && i.length) {
            var o = 0,
                n = i[o];
            e = e || [];
            for (var s = this._onceEvents && this._onceEvents[t]; n;) {
                var r = s && s[n];
                r && (this.off(t, n), delete s[n]), n.apply(this, e), o += r ? 0 : 1, n = i[o]
            }
            return this
        }
    }, t
}),
function (t, e) {
    "use strict";
    "function" == typeof define && define.amd ? define("get-size/get-size", [], function () {
        return e()
    }) : "object" == typeof module && module.exports ? module.exports = e() : t.getSize = e()
}(window, function () {
    "use strict";

    function t(t) {
        var e = parseFloat(t),
            i = t.indexOf("%") == -1 && !isNaN(e);
        return i && e
    }

    function e() {}

    function i() {
        for (var t = {
                width: 0,
                height: 0,
                innerWidth: 0,
                innerHeight: 0,
                outerWidth: 0,
                outerHeight: 0
            }, e = 0; e < h; e++) {
            var i = u[e];
            t[i] = 0
        }
        return t
    }

    function o(t) {
        var e = getComputedStyle(t);
        return e || a("Style returned " + e + ". Are you running this code in a hidden iframe on Firefox? See http://bit.ly/getsizebug1"), e
    }

    function n() {
        if (!d) {
            d = !0;
            var e = document.createElement("div");
            e.style.width = "200px", e.style.padding = "1px 2px 3px 4px", e.style.borderStyle = "solid", e.style.borderWidth = "1px 2px 3px 4px", e.style.boxSizing = "border-box";
            var i = document.body || document.documentElement;
            i.appendChild(e);
            var n = o(e);
            s.isBoxSizeOuter = r = 200 == t(n.width), i.removeChild(e)
        }
    }

    function s(e) {
        if (n(), "string" == typeof e && (e = document.querySelector(e)), e && "object" == typeof e && e.nodeType) {
            var s = o(e);
            if ("none" == s.display) return i();
            var a = {};
            a.width = e.offsetWidth, a.height = e.offsetHeight;
            for (var d = a.isBorderBox = "border-box" == s.boxSizing, l = 0; l < h; l++) {
                var f = u[l],
                    c = s[f],
                    m = parseFloat(c);
                a[f] = isNaN(m) ? 0 : m
            }
            var p = a.paddingLeft + a.paddingRight,
                y = a.paddingTop + a.paddingBottom,
                g = a.marginLeft + a.marginRight,
                v = a.marginTop + a.marginBottom,
                _ = a.borderLeftWidth + a.borderRightWidth,
                I = a.borderTopWidth + a.borderBottomWidth,
                z = d && r,
                x = t(s.width);
            x !== !1 && (a.width = x + (z ? 0 : p + _));
            var S = t(s.height);
            return S !== !1 && (a.height = S + (z ? 0 : y + I)), a.innerWidth = a.width - (p + _), a.innerHeight = a.height - (y + I), a.outerWidth = a.width + g, a.outerHeight = a.height + v, a
        }
    }
    var r, a = "undefined" == typeof console ? e : function (t) {
            console.error(t)
        },
        u = ["paddingLeft", "paddingRight", "paddingTop", "paddingBottom", "marginLeft", "marginRight", "marginTop", "marginBottom", "borderLeftWidth", "borderRightWidth", "borderTopWidth", "borderBottomWidth"],
        h = u.length,
        d = !1;
    return s
}),
function (t, e) {
    "use strict";
    "function" == typeof define && define.amd ? define("desandro-matches-selector/matches-selector", e) : "object" == typeof module && module.exports ? module.exports = e() : t.matchesSelector = e()
}(window, function () {
    "use strict";
    var t = function () {
        var t = window.Element.prototype;
        if (t.matches) return "matches";
        if (t.matchesSelector) return "matchesSelector";
        for (var e = ["webkit", "moz", "ms", "o"], i = 0; i < e.length; i++) {
            var o = e[i],
                n = o + "MatchesSelector";
            if (t[n]) return n
        }
    }();
    return function (e, i) {
        return e[t](i)
    }
}),
function (t, e) {
    "function" == typeof define && define.amd ? define("fizzy-ui-utils/utils", ["desandro-matches-selector/matches-selector"], function (i) {
        return e(t, i)
    }) : "object" == typeof module && module.exports ? module.exports = e(t, require("desandro-matches-selector")) : t.fizzyUIUtils = e(t, t.matchesSelector)
}(window, function (t, e) {
    var i = {};
    i.extend = function (t, e) {
        for (var i in e) t[i] = e[i];
        return t
    }, i.modulo = function (t, e) {
        return (t % e + e) % e
    }, i.makeArray = function (t) {
        var e = [];
        if (Array.isArray(t)) e = t;
        else if (t && "object" == typeof t && "number" == typeof t.length)
            for (var i = 0; i < t.length; i++) e.push(t[i]);
        else e.push(t);
        return e
    }, i.removeFrom = function (t, e) {
        var i = t.indexOf(e);
        i != -1 && t.splice(i, 1)
    }, i.getParent = function (t, i) {
        for (; t.parentNode && t != document.body;)
            if (t = t.parentNode, e(t, i)) return t
    }, i.getQueryElement = function (t) {
        return "string" == typeof t ? document.querySelector(t) : t
    }, i.handleEvent = function (t) {
        var e = "on" + t.type;
        this[e] && this[e](t)
    }, i.filterFindElements = function (t, o) {
        t = i.makeArray(t);
        var n = [];
        return t.forEach(function (t) {
            if (t instanceof HTMLElement) {
                if (!o) return void n.push(t);
                e(t, o) && n.push(t);
                for (var i = t.querySelectorAll(o), s = 0; s < i.length; s++) n.push(i[s])
            }
        }), n
    }, i.debounceMethod = function (t, e, i) {
        var o = t.prototype[e],
            n = e + "Timeout";
        t.prototype[e] = function () {
            var t = this[n];
            t && clearTimeout(t);
            var e = arguments,
                s = this;
            this[n] = setTimeout(function () {
                o.apply(s, e), delete s[n]
            }, i || 100)
        }
    }, i.docReady = function (t) {
        var e = document.readyState;
        "complete" == e || "interactive" == e ? setTimeout(t) : document.addEventListener("DOMContentLoaded", t)
    }, i.toDashed = function (t) {
        return t.replace(/(.)([A-Z])/g, function (t, e, i) {
            return e + "-" + i
        }).toLowerCase()
    };
    var o = t.console;
    return i.htmlInit = function (e, n) {
        i.docReady(function () {
            var s = i.toDashed(n),
                r = "data-" + s,
                a = document.querySelectorAll("[" + r + "]"),
                u = document.querySelectorAll(".js-" + s),
                h = i.makeArray(a).concat(i.makeArray(u)),
                d = r + "-options",
                l = t.jQuery;
            h.forEach(function (t) {
                var i, s = t.getAttribute(r) || t.getAttribute(d);
                try {
                    i = s && JSON.parse(s)
                } catch (a) {
                    return void(o && o.error("Error parsing " + r + " on " + t.className + ": " + a))
                }
                var u = new e(t, i);
                l && l.data(t, n, u)
            })
        })
    }, i
}),
function (t, e) {
    "function" == typeof define && define.amd ? define("outlayer/item", ["ev-emitter/ev-emitter", "get-size/get-size"], e) : "object" == typeof module && module.exports ? module.exports = e(require("ev-emitter"), require("get-size")) : (t.Outlayer = {}, t.Outlayer.Item = e(t.EvEmitter, t.getSize))
}(window, function (t, e) {
    "use strict";

    function i(t) {
        for (var e in t) return !1;
        return e = null, !0
    }

    function o(t, e) {
        t && (this.element = t, this.layout = e, this.position = {
            x: 0,
            y: 0
        }, this._create())
    }

    function n(t) {
        return t.replace(/([A-Z])/g, function (t) {
            return "-" + t.toLowerCase()
        })
    }
    var s = document.documentElement.style,
        r = "string" == typeof s.transition ? "transition" : "WebkitTransition",
        a = "string" == typeof s.transform ? "transform" : "WebkitTransform",
        u = {
            WebkitTransition: "webkitTransitionEnd",
            transition: "transitionend"
        }[r],
        h = {
            transform: a,
            transition: r,
            transitionDuration: r + "Duration",
            transitionProperty: r + "Property",
            transitionDelay: r + "Delay"
        },
        d = o.prototype = Object.create(t.prototype);
    d.constructor = o, d._create = function () {
        this._transn = {
            ingProperties: {},
            clean: {},
            onEnd: {}
        }, this.css({
            position: "absolute"
        })
    }, d.handleEvent = function (t) {
        var e = "on" + t.type;
        this[e] && this[e](t)
    }, d.getSize = function () {
        this.size = e(this.element)
    }, d.css = function (t) {
        var e = this.element.style;
        for (var i in t) {
            var o = h[i] || i;
            e[o] = t[i]
        }
    }, d.getPosition = function () {
        var t = getComputedStyle(this.element),
            e = this.layout._getOption("originLeft"),
            i = this.layout._getOption("originTop"),
            o = t[e ? "left" : "right"],
            n = t[i ? "top" : "bottom"],
            s = this.layout.size,
            r = o.indexOf("%") != -1 ? parseFloat(o) / 100 * s.width : parseInt(o, 10),
            a = n.indexOf("%") != -1 ? parseFloat(n) / 100 * s.height : parseInt(n, 10);
        r = isNaN(r) ? 0 : r, a = isNaN(a) ? 0 : a, r -= e ? s.paddingLeft : s.paddingRight, a -= i ? s.paddingTop : s.paddingBottom, this.position.x = r, this.position.y = a
    }, d.layoutPosition = function () {
        var t = this.layout.size,
            e = {},
            i = this.layout._getOption("originLeft"),
            o = this.layout._getOption("originTop"),
            n = i ? "paddingLeft" : "paddingRight",
            s = i ? "left" : "right",
            r = i ? "right" : "left",
            a = this.position.x + t[n];
        e[s] = this.getXValue(a), e[r] = "";
        var u = o ? "paddingTop" : "paddingBottom",
            h = o ? "top" : "bottom",
            d = o ? "bottom" : "top",
            l = this.position.y + t[u];
        e[h] = this.getYValue(l), e[d] = "", this.css(e), this.emitEvent("layout", [this])
    }, d.getXValue = function (t) {
        var e = this.layout._getOption("horizontal");
        return this.layout.options.percentPosition && !e ? t / this.layout.size.width * 100 + "%" : t + "px"
    }, d.getYValue = function (t) {
        var e = this.layout._getOption("horizontal");
        return this.layout.options.percentPosition && e ? t / this.layout.size.height * 100 + "%" : t + "px"
    }, d._transitionTo = function (t, e) {
        this.getPosition();
        var i = this.position.x,
            o = this.position.y,
            n = parseInt(t, 10),
            s = parseInt(e, 10),
            r = n === this.position.x && s === this.position.y;
        if (this.setPosition(t, e), r && !this.isTransitioning) return void this.layoutPosition();
        var a = t - i,
            u = e - o,
            h = {};
        h.transform = this.getTranslate(a, u), this.transition({
            to: h,
            onTransitionEnd: {
                transform: this.layoutPosition
            },
            isCleaning: !0
        })
    }, d.getTranslate = function (t, e) {
        var i = this.layout._getOption("originLeft"),
            o = this.layout._getOption("originTop");
        return t = i ? t : -t, e = o ? e : -e, "translate3d(" + t + "px, " + e + "px, 0)"
    }, d.goTo = function (t, e) {
        this.setPosition(t, e), this.layoutPosition()
    }, d.moveTo = d._transitionTo, d.setPosition = function (t, e) {
        this.position.x = parseInt(t, 10), this.position.y = parseInt(e, 10)
    }, d._nonTransition = function (t) {
        this.css(t.to), t.isCleaning && this._removeStyles(t.to);
        for (var e in t.onTransitionEnd) t.onTransitionEnd[e].call(this)
    }, d.transition = function (t) {
        if (!parseFloat(this.layout.options.transitionDuration)) return void this._nonTransition(t);
        var e = this._transn;
        for (var i in t.onTransitionEnd) e.onEnd[i] = t.onTransitionEnd[i];
        for (i in t.to) e.ingProperties[i] = !0, t.isCleaning && (e.clean[i] = !0);
        if (t.from) {
            this.css(t.from);
            var o = this.element.offsetHeight;
            o = null
        }
        this.enableTransition(t.to), this.css(t.to), this.isTransitioning = !0
    };
    var l = "opacity," + n(a);
    d.enableTransition = function () {
        if (!this.isTransitioning) {
            var t = this.layout.options.transitionDuration;
            t = "number" == typeof t ? t + "ms" : t, this.css({
                transitionProperty: l,
                transitionDuration: t,
                transitionDelay: this.staggerDelay || 0
            }), this.element.addEventListener(u, this, !1)
        }
    }, d.onwebkitTransitionEnd = function (t) {
        this.ontransitionend(t)
    }, d.onotransitionend = function (t) {
        this.ontransitionend(t)
    };
    var f = {
        "-webkit-transform": "transform"
    };
    d.ontransitionend = function (t) {
        if (t.target === this.element) {
            var e = this._transn,
                o = f[t.propertyName] || t.propertyName;
            if (delete e.ingProperties[o], i(e.ingProperties) && this.disableTransition(), o in e.clean && (this.element.style[t.propertyName] = "", delete e.clean[o]), o in e.onEnd) {
                var n = e.onEnd[o];
                n.call(this), delete e.onEnd[o]
            }
            this.emitEvent("transitionEnd", [this])
        }
    }, d.disableTransition = function () {
        this.removeTransitionStyles(), this.element.removeEventListener(u, this, !1), this.isTransitioning = !1
    }, d._removeStyles = function (t) {
        var e = {};
        for (var i in t) e[i] = "";
        this.css(e)
    };
    var c = {
        transitionProperty: "",
        transitionDuration: "",
        transitionDelay: ""
    };
    return d.removeTransitionStyles = function () {
        this.css(c)
    }, d.stagger = function (t) {
        t = isNaN(t) ? 0 : t, this.staggerDelay = t + "ms"
    }, d.removeElem = function () {
        this.element.parentNode.removeChild(this.element), this.css({
            display: ""
        }), this.emitEvent("remove", [this])
    }, d.remove = function () {
        return r && parseFloat(this.layout.options.transitionDuration) ? (this.once("transitionEnd", function () {
            this.removeElem()
        }), void this.hide()) : void this.removeElem()
    }, d.reveal = function () {
        delete this.isHidden, this.css({
            display: ""
        });
        var t = this.layout.options,
            e = {},
            i = this.getHideRevealTransitionEndProperty("visibleStyle");
        e[i] = this.onRevealTransitionEnd, this.transition({
            from: t.hiddenStyle,
            to: t.visibleStyle,
            isCleaning: !0,
            onTransitionEnd: e
        })
    }, d.onRevealTransitionEnd = function () {
        this.isHidden || this.emitEvent("reveal")
    }, d.getHideRevealTransitionEndProperty = function (t) {
        var e = this.layout.options[t];
        if (e.opacity) return "opacity";
        for (var i in e) return i
    }, d.hide = function () {
        this.isHidden = !0, this.css({
            display: ""
        });
        var t = this.layout.options,
            e = {},
            i = this.getHideRevealTransitionEndProperty("hiddenStyle");
        e[i] = this.onHideTransitionEnd, this.transition({
            from: t.visibleStyle,
            to: t.hiddenStyle,
            isCleaning: !0,
            onTransitionEnd: e
        })
    }, d.onHideTransitionEnd = function () {
        this.isHidden && (this.css({
            display: "none"
        }), this.emitEvent("hide"))
    }, d.destroy = function () {
        this.css({
            position: "",
            left: "",
            right: "",
            top: "",
            bottom: "",
            transition: "",
            transform: ""
        })
    }, o
}),
function (t, e) {
    "use strict";
    "function" == typeof define && define.amd ? define("outlayer/outlayer", ["ev-emitter/ev-emitter", "get-size/get-size", "fizzy-ui-utils/utils", "./item"], function (i, o, n, s) {
        return e(t, i, o, n, s)
    }) : "object" == typeof module && module.exports ? module.exports = e(t, require("ev-emitter"), require("get-size"), require("fizzy-ui-utils"), require("./item")) : t.Outlayer = e(t, t.EvEmitter, t.getSize, t.fizzyUIUtils, t.Outlayer.Item)
}(window, function (t, e, i, o, n) {
    "use strict";

    function s(t, e) {
        var i = o.getQueryElement(t);
        if (!i) return void(u && u.error("Bad element for " + this.constructor.namespace + ": " + (i || t)));
        this.element = i, h && (this.$element = h(this.element)), this.options = o.extend({}, this.constructor.defaults), this.option(e);
        var n = ++l;
        this.element.outlayerGUID = n, f[n] = this, this._create();
        var s = this._getOption("initLayout");
        s && this.layout()
    }

    function r(t) {
        function e() {
            t.apply(this, arguments)
        }
        return e.prototype = Object.create(t.prototype), e.prototype.constructor = e, e
    }

    function a(t) {
        if ("number" == typeof t) return t;
        var e = t.match(/(^\d*\.?\d*)(\w*)/),
            i = e && e[1],
            o = e && e[2];
        if (!i.length) return 0;
        i = parseFloat(i);
        var n = m[o] || 1;
        return i * n
    }
    var u = t.console,
        h = t.jQuery,
        d = function () {},
        l = 0,
        f = {};
    s.namespace = "outlayer", s.Item = n, s.defaults = {
        containerStyle: {
            position: "relative"
        },
        initLayout: !0,
        originLeft: !0,
        originTop: !0,
        resize: !0,
        resizeContainer: !0,
        transitionDuration: "0.4s",
        hiddenStyle: {
            opacity: 0,
            transform: "scale(0.001)"
        },
        visibleStyle: {
            opacity: 1,
            transform: "scale(1)"
        }
    };
    var c = s.prototype;
    o.extend(c, e.prototype), c.option = function (t) {
        o.extend(this.options, t)
    }, c._getOption = function (t) {
        var e = this.constructor.compatOptions[t];
        return e && void 0 !== this.options[e] ? this.options[e] : this.options[t]
    }, s.compatOptions = {
        initLayout: "isInitLayout",
        horizontal: "isHorizontal",
        layoutInstant: "isLayoutInstant",
        originLeft: "isOriginLeft",
        originTop: "isOriginTop",
        resize: "isResizeBound",
        resizeContainer: "isResizingContainer"
    }, c._create = function () {
        this.reloadItems(), this.stamps = [], this.stamp(this.options.stamp), o.extend(this.element.style, this.options.containerStyle);
        var t = this._getOption("resize");
        t && this.bindResize()
    }, c.reloadItems = function () {
        this.items = this._itemize(this.element.children)
    }, c._itemize = function (t) {
        for (var e = this._filterFindItemElements(t), i = this.constructor.Item, o = [], n = 0; n < e.length; n++) {
            var s = e[n],
                r = new i(s, this);
            o.push(r)
        }
        return o
    }, c._filterFindItemElements = function (t) {
        return o.filterFindElements(t, this.options.itemSelector)
    }, c.getItemElements = function () {
        return this.items.map(function (t) {
            return t.element
        })
    }, c.layout = function () {
        this._resetLayout(), this._manageStamps();
        var t = this._getOption("layoutInstant"),
            e = void 0 !== t ? t : !this._isLayoutInited;
        this.layoutItems(this.items, e), this._isLayoutInited = !0
    }, c._init = c.layout, c._resetLayout = function () {
        this.getSize()
    }, c.getSize = function () {
        this.size = i(this.element)
    }, c._getMeasurement = function (t, e) {
        var o, n = this.options[t];
        n ? ("string" == typeof n ? o = this.element.querySelector(n) : n instanceof HTMLElement && (o = n), this[t] = o ? i(o)[e] : n) : this[t] = 0
    }, c.layoutItems = function (t, e) {
        t = this._getItemsForLayout(t), this._layoutItems(t, e), this._postLayout()
    }, c._getItemsForLayout = function (t) {
        return t.filter(function (t) {
            return !t.isIgnored
        })
    }, c._layoutItems = function (t, e) {
        if (this._emitCompleteOnItems("layout", t), t && t.length) {
            var i = [];
            t.forEach(function (t) {
                var o = this._getItemLayoutPosition(t);
                o.item = t, o.isInstant = e || t.isLayoutInstant, i.push(o)
            }, this), this._processLayoutQueue(i)
        }
    }, c._getItemLayoutPosition = function () {
        return {
            x: 0,
            y: 0
        }
    }, c._processLayoutQueue = function (t) {
        this.updateStagger(), t.forEach(function (t, e) {
            this._positionItem(t.item, t.x, t.y, t.isInstant, e)
        }, this)
    }, c.updateStagger = function () {
        var t = this.options.stagger;
        return null === t || void 0 === t ? void(this.stagger = 0) : (this.stagger = a(t), this.stagger)
    }, c._positionItem = function (t, e, i, o, n) {
        o ? t.goTo(e, i) : (t.stagger(n * this.stagger), t.moveTo(e, i))
    }, c._postLayout = function () {
        this.resizeContainer()
    }, c.resizeContainer = function () {
        var t = this._getOption("resizeContainer");
        if (t) {
            var e = this._getContainerSize();
            e && (this._setContainerMeasure(e.width, !0), this._setContainerMeasure(e.height, !1))
        }
    }, c._getContainerSize = d, c._setContainerMeasure = function (t, e) {
        if (void 0 !== t) {
            var i = this.size;
            i.isBorderBox && (t += e ? i.paddingLeft + i.paddingRight + i.borderLeftWidth + i.borderRightWidth : i.paddingBottom + i.paddingTop + i.borderTopWidth + i.borderBottomWidth), t = Math.max(t, 0), this.element.style[e ? "width" : "height"] = t + "px"
        }
    }, c._emitCompleteOnItems = function (t, e) {
        function i() {
            n.dispatchEvent(t + "Complete", null, [e])
        }

        function o() {
            r++, r == s && i()
        }
        var n = this,
            s = e.length;
        if (!e || !s) return void i();
        var r = 0;
        e.forEach(function (e) {
            e.once(t, o)
        })
    }, c.dispatchEvent = function (t, e, i) {
        var o = e ? [e].concat(i) : i;
        if (this.emitEvent(t, o), h)
            if (this.$element = this.$element || h(this.element), e) {
                var n = h.Event(e);
                n.type = t, this.$element.trigger(n, i)
            } else this.$element.trigger(t, i)
    }, c.ignore = function (t) {
        var e = this.getItem(t);
        e && (e.isIgnored = !0)
    }, c.unignore = function (t) {
        var e = this.getItem(t);
        e && delete e.isIgnored
    }, c.stamp = function (t) {
        t = this._find(t), t && (this.stamps = this.stamps.concat(t), t.forEach(this.ignore, this))
    }, c.unstamp = function (t) {
        t = this._find(t), t && t.forEach(function (t) {
            o.removeFrom(this.stamps, t), this.unignore(t)
        }, this)
    }, c._find = function (t) {
        if (t) return "string" == typeof t && (t = this.element.querySelectorAll(t)), t = o.makeArray(t)
    }, c._manageStamps = function () {
        this.stamps && this.stamps.length && (this._getBoundingRect(), this.stamps.forEach(this._manageStamp, this))
    }, c._getBoundingRect = function () {
        var t = this.element.getBoundingClientRect(),
            e = this.size;
        this._boundingRect = {
            left: t.left + e.paddingLeft + e.borderLeftWidth,
            top: t.top + e.paddingTop + e.borderTopWidth,
            right: t.right - (e.paddingRight + e.borderRightWidth),
            bottom: t.bottom - (e.paddingBottom + e.borderBottomWidth)
        }
    }, c._manageStamp = d, c._getElementOffset = function (t) {
        var e = t.getBoundingClientRect(),
            o = this._boundingRect,
            n = i(t),
            s = {
                left: e.left - o.left - n.marginLeft,
                top: e.top - o.top - n.marginTop,
                right: o.right - e.right - n.marginRight,
                bottom: o.bottom - e.bottom - n.marginBottom
            };
        return s
    }, c.handleEvent = o.handleEvent, c.bindResize = function () {
        t.addEventListener("resize", this), this.isResizeBound = !0
    }, c.unbindResize = function () {
        t.removeEventListener("resize", this), this.isResizeBound = !1
    }, c.onresize = function () {
        this.resize()
    }, o.debounceMethod(s, "onresize", 100), c.resize = function () {
        this.isResizeBound && this.needsResizeLayout() && this.layout()
    }, c.needsResizeLayout = function () {
        var t = i(this.element),
            e = this.size && t;
        return e && t.innerWidth !== this.size.innerWidth
    }, c.addItems = function (t) {
        var e = this._itemize(t);
        return e.length && (this.items = this.items.concat(e)), e
    }, c.appended = function (t) {
        var e = this.addItems(t);
        e.length && (this.layoutItems(e, !0), this.reveal(e))
    }, c.prepended = function (t) {
        var e = this._itemize(t);
        if (e.length) {
            var i = this.items.slice(0);
            this.items = e.concat(i), this._resetLayout(), this._manageStamps(), this.layoutItems(e, !0), this.reveal(e), this.layoutItems(i)
        }
    }, c.reveal = function (t) {
        if (this._emitCompleteOnItems("reveal", t), t && t.length) {
            var e = this.updateStagger();
            t.forEach(function (t, i) {
                t.stagger(i * e), t.reveal()
            })
        }
    }, c.hide = function (t) {
        if (this._emitCompleteOnItems("hide", t), t && t.length) {
            var e = this.updateStagger();
            t.forEach(function (t, i) {
                t.stagger(i * e), t.hide()
            })
        }
    }, c.revealItemElements = function (t) {
        var e = this.getItems(t);
        this.reveal(e)
    }, c.hideItemElements = function (t) {
        var e = this.getItems(t);
        this.hide(e)
    }, c.getItem = function (t) {
        for (var e = 0; e < this.items.length; e++) {
            var i = this.items[e];
            if (i.element == t) return i
        }
    }, c.getItems = function (t) {
        t = o.makeArray(t);
        var e = [];
        return t.forEach(function (t) {
            var i = this.getItem(t);
            i && e.push(i)
        }, this), e
    }, c.remove = function (t) {
        var e = this.getItems(t);
        this._emitCompleteOnItems("remove", e), e && e.length && e.forEach(function (t) {
            t.remove(), o.removeFrom(this.items, t)
        }, this)
    }, c.destroy = function () {
        var t = this.element.style;
        t.height = "", t.position = "", t.width = "", this.items.forEach(function (t) {
            t.destroy()
        }), this.unbindResize();
        var e = this.element.outlayerGUID;
        delete f[e], delete this.element.outlayerGUID, h && h.removeData(this.element, this.constructor.namespace)
    }, s.data = function (t) {
        t = o.getQueryElement(t);
        var e = t && t.outlayerGUID;
        return e && f[e]
    }, s.create = function (t, e) {
        var i = r(s);
        return i.defaults = o.extend({}, s.defaults), o.extend(i.defaults, e), i.compatOptions = o.extend({}, s.compatOptions), i.namespace = t, i.data = s.data, i.Item = r(n), o.htmlInit(i, t), h && h.bridget && h.bridget(t, i), i
    };
    var m = {
        ms: 1,
        s: 1e3
    };
    return s.Item = n, s
}),
function (t, e) {
    "function" == typeof define && define.amd ? define("isotope/js/item", ["outlayer/outlayer"], e) : "object" == typeof module && module.exports ? module.exports = e(require("outlayer")) : (t.Isotope = t.Isotope || {}, t.Isotope.Item = e(t.Outlayer))
}(window, function (t) {
    "use strict";

    function e() {
        t.Item.apply(this, arguments)
    }
    var i = e.prototype = Object.create(t.Item.prototype),
        o = i._create;
    i._create = function () {
        this.id = this.layout.itemGUID++, o.call(this), this.sortData = {}
    }, i.updateSortData = function () {
        if (!this.isIgnored) {
            this.sortData.id = this.id, this.sortData["original-order"] = this.id, this.sortData.random = Math.random();
            var t = this.layout.options.getSortData,
                e = this.layout._sorters;
            for (var i in t) {
                var o = e[i];
                this.sortData[i] = o(this.element, this)
            }
        }
    };
    var n = i.destroy;
    return i.destroy = function () {
        n.apply(this, arguments), this.css({
            display: ""
        })
    }, e
}),
function (t, e) {
    "function" == typeof define && define.amd ? define("isotope/js/layout-mode", ["get-size/get-size", "outlayer/outlayer"], e) : "object" == typeof module && module.exports ? module.exports = e(require("get-size"), require("outlayer")) : (t.Isotope = t.Isotope || {}, t.Isotope.LayoutMode = e(t.getSize, t.Outlayer))
}(window, function (t, e) {
    "use strict";

    function i(t) {
        this.isotope = t, t && (this.options = t.options[this.namespace], this.element = t.element, this.items = t.filteredItems, this.size = t.size)
    }
    var o = i.prototype,
        n = ["_resetLayout", "_getItemLayoutPosition", "_manageStamp", "_getContainerSize", "_getElementOffset", "needsResizeLayout", "_getOption"];
    return n.forEach(function (t) {
        o[t] = function () {
            return e.prototype[t].apply(this.isotope, arguments)
        }
    }), o.needsVerticalResizeLayout = function () {
        var e = t(this.isotope.element),
            i = this.isotope.size && e;
        return i && e.innerHeight != this.isotope.size.innerHeight
    }, o._getMeasurement = function () {
        this.isotope._getMeasurement.apply(this, arguments)
    }, o.getColumnWidth = function () {
        this.getSegmentSize("column", "Width")
    }, o.getRowHeight = function () {
        this.getSegmentSize("row", "Height")
    }, o.getSegmentSize = function (t, e) {
        var i = t + e,
            o = "outer" + e;
        if (this._getMeasurement(i, o), !this[i]) {
            var n = this.getFirstItemSize();
            this[i] = n && n[o] || this.isotope.size["inner" + e]
        }
    }, o.getFirstItemSize = function () {
        var e = this.isotope.filteredItems[0];
        return e && e.element && t(e.element)
    }, o.layout = function () {
        this.isotope.layout.apply(this.isotope, arguments)
    }, o.getSize = function () {
        this.isotope.getSize(), this.size = this.isotope.size
    }, i.modes = {}, i.create = function (t, e) {
        function n() {
            i.apply(this, arguments)
        }
        return n.prototype = Object.create(o), n.prototype.constructor = n, e && (n.options = e), n.prototype.namespace = t, i.modes[t] = n, n
    }, i
}),
function (t, e) {
    "function" == typeof define && define.amd ? define("masonry/masonry", ["outlayer/outlayer", "get-size/get-size"], e) : "object" == typeof module && module.exports ? module.exports = e(require("outlayer"), require("get-size")) : t.Masonry = e(t.Outlayer, t.getSize)
}(window, function (t, e) {
    var i = t.create("masonry");
    i.compatOptions.fitWidth = "isFitWidth";
    var o = i.prototype;
    return o._resetLayout = function () {
        this.getSize(), this._getMeasurement("columnWidth", "outerWidth"), this._getMeasurement("gutter", "outerWidth"), this.measureColumns(), this.colYs = [];
        for (var t = 0; t < this.cols; t++) this.colYs.push(0);
        this.maxY = 0, this.horizontalColIndex = 0
    }, o.measureColumns = function () {
        if (this.getContainerWidth(), !this.columnWidth) {
            var t = this.items[0],
                i = t && t.element;
            this.columnWidth = i && e(i).outerWidth || this.containerWidth
        }
        var o = this.columnWidth += this.gutter,
            n = this.containerWidth + this.gutter,
            s = n / o,
            r = o - n % o,
            a = r && r < 1 ? "round" : "floor";
        s = Math[a](s), this.cols = Math.max(s, 1)
    }, o.getContainerWidth = function () {
        var t = this._getOption("fitWidth"),
            i = t ? this.element.parentNode : this.element,
            o = e(i);
        this.containerWidth = o && o.innerWidth
    }, o._getItemLayoutPosition = function (t) {
        t.getSize();
        var e = t.size.outerWidth % this.columnWidth,
            i = e && e < 1 ? "round" : "ceil",
            o = Math[i](t.size.outerWidth / this.columnWidth);
        o = Math.min(o, this.cols);
        for (var n = this.options.horizontalOrder ? "_getHorizontalColPosition" : "_getTopColPosition", s = this[n](o, t), r = {
                x: this.columnWidth * s.col,
                y: s.y
            }, a = s.y + t.size.outerHeight, u = o + s.col, h = s.col; h < u; h++) this.colYs[h] = a;
        return r
    }, o._getTopColPosition = function (t) {
        var e = this._getTopColGroup(t),
            i = Math.min.apply(Math, e);
        return {
            col: e.indexOf(i),
            y: i
        }
    }, o._getTopColGroup = function (t) {
        if (t < 2) return this.colYs;
        for (var e = [], i = this.cols + 1 - t, o = 0; o < i; o++) e[o] = this._getColGroupY(o, t);
        return e
    }, o._getColGroupY = function (t, e) {
        if (e < 2) return this.colYs[t];
        var i = this.colYs.slice(t, t + e);
        return Math.max.apply(Math, i)
    }, o._getHorizontalColPosition = function (t, e) {
        var i = this.horizontalColIndex % this.cols,
            o = t > 1 && i + t > this.cols;
        i = o ? 0 : i;
        var n = e.size.outerWidth && e.size.outerHeight;
        return this.horizontalColIndex = n ? i + t : this.horizontalColIndex, {
            col: i,
            y: this._getColGroupY(i, t)
        }
    }, o._manageStamp = function (t) {
        var i = e(t),
            o = this._getElementOffset(t),
            n = this._getOption("originLeft"),
            s = n ? o.left : o.right,
            r = s + i.outerWidth,
            a = Math.floor(s / this.columnWidth);
        a = Math.max(0, a);
        var u = Math.floor(r / this.columnWidth);
        u -= r % this.columnWidth ? 0 : 1, u = Math.min(this.cols - 1, u);
        for (var h = this._getOption("originTop"), d = (h ? o.top : o.bottom) + i.outerHeight, l = a; l <= u; l++) this.colYs[l] = Math.max(d, this.colYs[l])
    }, o._getContainerSize = function () {
        this.maxY = Math.max.apply(Math, this.colYs);
        var t = {
            height: this.maxY
        };
        return this._getOption("fitWidth") && (t.width = this._getContainerFitWidth()), t
    }, o._getContainerFitWidth = function () {
        for (var t = 0, e = this.cols; --e && 0 === this.colYs[e];) t++;
        return (this.cols - t) * this.columnWidth - this.gutter
    }, o.needsResizeLayout = function () {
        var t = this.containerWidth;
        return this.getContainerWidth(), t != this.containerWidth
    }, i
}),
function (t, e) {
    "function" == typeof define && define.amd ? define("isotope/js/layout-modes/masonry", ["../layout-mode", "masonry/masonry"], e) : "object" == typeof module && module.exports ? module.exports = e(require("../layout-mode"), require("masonry-layout")) : e(t.Isotope.LayoutMode, t.Masonry)
}(window, function (t, e) {
    "use strict";
    var i = t.create("masonry"),
        o = i.prototype,
        n = {
            _getElementOffset: !0,
            layout: !0,
            _getMeasurement: !0
        };
    for (var s in e.prototype) n[s] || (o[s] = e.prototype[s]);
    var r = o.measureColumns;
    o.measureColumns = function () {
        this.items = this.isotope.filteredItems, r.call(this)
    };
    var a = o._getOption;
    return o._getOption = function (t) {
        return "fitWidth" == t ? void 0 !== this.options.isFitWidth ? this.options.isFitWidth : this.options.fitWidth : a.apply(this.isotope, arguments)
    }, i
}),
function (t, e) {
    "function" == typeof define && define.amd ? define("isotope/js/layout-modes/fit-rows", ["../layout-mode"], e) : "object" == typeof exports ? module.exports = e(require("../layout-mode")) : e(t.Isotope.LayoutMode)
}(window, function (t) {
    "use strict";
    var e = t.create("fitRows"),
        i = e.prototype;
    return i._resetLayout = function () {
        this.x = 0, this.y = 0, this.maxY = 0, this._getMeasurement("gutter", "outerWidth")
    }, i._getItemLayoutPosition = function (t) {
        t.getSize();
        var e = t.size.outerWidth + this.gutter,
            i = this.isotope.size.innerWidth + this.gutter;
        0 !== this.x && e + this.x > i && (this.x = 0, this.y = this.maxY);
        var o = {
            x: this.x,
            y: this.y
        };
        return this.maxY = Math.max(this.maxY, this.y + t.size.outerHeight), this.x += e, o
    }, i._getContainerSize = function () {
        return {
            height: this.maxY
        }
    }, e
}),
function (t, e) {
    "function" == typeof define && define.amd ? define("isotope/js/layout-modes/vertical", ["../layout-mode"], e) : "object" == typeof module && module.exports ? module.exports = e(require("../layout-mode")) : e(t.Isotope.LayoutMode)
}(window, function (t) {
    "use strict";
    var e = t.create("vertical", {
            horizontalAlignment: 0
        }),
        i = e.prototype;
    return i._resetLayout = function () {
        this.y = 0
    }, i._getItemLayoutPosition = function (t) {
        t.getSize();
        var e = (this.isotope.size.innerWidth - t.size.outerWidth) * this.options.horizontalAlignment,
            i = this.y;
        return this.y += t.size.outerHeight, {
            x: e,
            y: i
        }
    }, i._getContainerSize = function () {
        return {
            height: this.y
        }
    }, e
}),
function (t, e) {
    "function" == typeof define && define.amd ? define(["outlayer/outlayer", "get-size/get-size", "desandro-matches-selector/matches-selector", "fizzy-ui-utils/utils", "isotope/js/item", "isotope/js/layout-mode", "isotope/js/layout-modes/masonry", "isotope/js/layout-modes/fit-rows", "isotope/js/layout-modes/vertical"], function (i, o, n, s, r, a) {
        return e(t, i, o, n, s, r, a)
    }) : "object" == typeof module && module.exports ? module.exports = e(t, require("outlayer"), require("get-size"), require("desandro-matches-selector"), require("fizzy-ui-utils"), require("isotope/js/item"), require("isotope/js/layout-mode"), require("isotope/js/layout-modes/masonry"), require("isotope/js/layout-modes/fit-rows"), require("isotope/js/layout-modes/vertical")) : t.Isotope = e(t, t.Outlayer, t.getSize, t.matchesSelector, t.fizzyUIUtils, t.Isotope.Item, t.Isotope.LayoutMode)
}(window, function (t, e, i, o, n, s, r) {
    function a(t, e) {
        return function (i, o) {
            for (var n = 0; n < t.length; n++) {
                var s = t[n],
                    r = i.sortData[s],
                    a = o.sortData[s];
                if (r > a || r < a) {
                    var u = void 0 !== e[s] ? e[s] : e,
                        h = u ? 1 : -1;
                    return (r > a ? 1 : -1) * h
                }
            }
            return 0
        }
    }
    var u = t.jQuery,
        h = String.prototype.trim ? function (t) {
            return t.trim()
        } : function (t) {
            return t.replace(/^\s+|\s+$/g, "")
        },
        d = e.create("isotope", {
            layoutMode: "masonry",
            isJQueryFiltering: !0,
            sortAscending: !0
        });
    d.Item = s, d.LayoutMode = r;
    var l = d.prototype;
    l._create = function () {
        this.itemGUID = 0, this._sorters = {}, this._getSorters(), e.prototype._create.call(this), this.modes = {}, this.filteredItems = this.items, this.sortHistory = ["original-order"];
        for (var t in r.modes) this._initLayoutMode(t)
    }, l.reloadItems = function () {
        this.itemGUID = 0, e.prototype.reloadItems.call(this)
    }, l._itemize = function () {
        for (var t = e.prototype._itemize.apply(this, arguments), i = 0; i < t.length; i++) {
            var o = t[i];
            o.id = this.itemGUID++
        }
        return this._updateItemsSortData(t), t
    }, l._initLayoutMode = function (t) {
        var e = r.modes[t],
            i = this.options[t] || {};
        this.options[t] = e.options ? n.extend(e.options, i) : i, this.modes[t] = new e(this)
    }, l.layout = function () {
        return !this._isLayoutInited && this._getOption("initLayout") ? void this.arrange() : void this._layout()
    }, l._layout = function () {
        var t = this._getIsInstant();
        this._resetLayout(), this._manageStamps(), this.layoutItems(this.filteredItems, t), this._isLayoutInited = !0
    }, l.arrange = function (t) {
        this.option(t), this._getIsInstant();
        var e = this._filter(this.items);
        this.filteredItems = e.matches, this._bindArrangeComplete(), this._isInstant ? this._noTransition(this._hideReveal, [e]) : this._hideReveal(e), this._sort(), this._layout()
    }, l._init = l.arrange, l._hideReveal = function (t) {
        this.reveal(t.needReveal), this.hide(t.needHide)
    }, l._getIsInstant = function () {
        var t = this._getOption("layoutInstant"),
            e = void 0 !== t ? t : !this._isLayoutInited;
        return this._isInstant = e, e
    }, l._bindArrangeComplete = function () {
        function t() {
            e && i && o && n.dispatchEvent("arrangeComplete", null, [n.filteredItems])
        }
        var e, i, o, n = this;
        this.once("layoutComplete", function () {
            e = !0, t()
        }), this.once("hideComplete", function () {
            i = !0, t()
        }), this.once("revealComplete", function () {
            o = !0, t()
        })
    }, l._filter = function (t) {
        var e = this.options.filter;
        e = e || "*";
        for (var i = [], o = [], n = [], s = this._getFilterTest(e), r = 0; r < t.length; r++) {
            var a = t[r];
            if (!a.isIgnored) {
                var u = s(a);
                u && i.push(a), u && a.isHidden ? o.push(a) : u || a.isHidden || n.push(a)
            }
        }
        return {
            matches: i,
            needReveal: o,
            needHide: n
        }
    }, l._getFilterTest = function (t) {
        return u && this.options.isJQueryFiltering ? function (e) {
            return u(e.element).is(t)
        } : "function" == typeof t ? function (e) {
            return t(e.element)
        } : function (e) {
            return o(e.element, t)
        }
    }, l.updateSortData = function (t) {
        var e;
        t ? (t = n.makeArray(t), e = this.getItems(t)) : e = this.items, this._getSorters(), this._updateItemsSortData(e)
    }, l._getSorters = function () {
        var t = this.options.getSortData;
        for (var e in t) {
            var i = t[e];
            this._sorters[e] = f(i)
        }
    }, l._updateItemsSortData = function (t) {
        for (var e = t && t.length, i = 0; e && i < e; i++) {
            var o = t[i];
            o.updateSortData()
        }
    };
    var f = function () {
        function t(t) {
            if ("string" != typeof t) return t;
            var i = h(t).split(" "),
                o = i[0],
                n = o.match(/^\[(.+)\]$/),
                s = n && n[1],
                r = e(s, o),
                a = d.sortDataParsers[i[1]];
            return t = a ? function (t) {
                return t && a(r(t))
            } : function (t) {
                return t && r(t)
            }
        }

        function e(t, e) {
            return t ? function (e) {
                return e.getAttribute(t)
            } : function (t) {
                var i = t.querySelector(e);
                return i && i.textContent
            }
        }
        return t
    }();
    d.sortDataParsers = {
        parseInt: function (t) {
            return parseInt(t, 10)
        },
        parseFloat: function (t) {
            return parseFloat(t)
        }
    }, l._sort = function () {
        if (this.options.sortBy) {
            var t = n.makeArray(this.options.sortBy);
            this._getIsSameSortBy(t) || (this.sortHistory = t.concat(this.sortHistory));
            var e = a(this.sortHistory, this.options.sortAscending);
            this.filteredItems.sort(e)
        }
    }, l._getIsSameSortBy = function (t) {
        for (var e = 0; e < t.length; e++)
            if (t[e] != this.sortHistory[e]) return !1;
        return !0
    }, l._mode = function () {
        var t = this.options.layoutMode,
            e = this.modes[t];
        if (!e) throw new Error("No layout mode: " + t);
        return e.options = this.options[t], e
    }, l._resetLayout = function () {
        e.prototype._resetLayout.call(this), this._mode()._resetLayout()
    }, l._getItemLayoutPosition = function (t) {
        return this._mode()._getItemLayoutPosition(t)
    }, l._manageStamp = function (t) {
        this._mode()._manageStamp(t)
    }, l._getContainerSize = function () {
        return this._mode()._getContainerSize()
    }, l.needsResizeLayout = function () {
        return this._mode().needsResizeLayout()
    }, l.appended = function (t) {
        var e = this.addItems(t);
        if (e.length) {
            var i = this._filterRevealAdded(e);
            this.filteredItems = this.filteredItems.concat(i)
        }
    }, l.prepended = function (t) {
        var e = this._itemize(t);
        if (e.length) {
            this._resetLayout(), this._manageStamps();
            var i = this._filterRevealAdded(e);
            this.layoutItems(this.filteredItems), this.filteredItems = i.concat(this.filteredItems), this.items = e.concat(this.items)
        }
    }, l._filterRevealAdded = function (t) {
        var e = this._filter(t);
        return this.hide(e.needHide), this.reveal(e.matches), this.layoutItems(e.matches, !0), e.matches
    }, l.insert = function (t) {
        var e = this.addItems(t);
        if (e.length) {
            var i, o, n = e.length;
            for (i = 0; i < n; i++) o = e[i], this.element.appendChild(o.element);
            var s = this._filter(e).matches;
            for (i = 0; i < n; i++) e[i].isLayoutInstant = !0;
            for (this.arrange(), i = 0; i < n; i++) delete e[i].isLayoutInstant;
            this.reveal(s)
        }
    };
    var c = l.remove;
    return l.remove = function (t) {
        t = n.makeArray(t);
        var e = this.getItems(t);
        c.call(this, t);
        for (var i = e && e.length, o = 0; i && o < i; o++) {
            var s = e[o];
            n.removeFrom(this.filteredItems, s)
        }
    }, l.shuffle = function () {
        for (var t = 0; t < this.items.length; t++) {
            var e = this.items[t];
            e.sortData.random = Math.random()
        }
        this.options.sortBy = "random", this._sort(), this._layout()
    }, l._noTransition = function (t, e) {
        var i = this.options.transitionDuration;
        this.options.transitionDuration = 0;
        var o = t.apply(this, e);
        return this.options.transitionDuration = i, o
    }, l.getFilteredItemElements = function () {
        return this.filteredItems.map(function (t) {
            return t.element
        })
    }, d
});


/*!
 * Packery PACKAGED v2.1.1
 * Gapless, draggable grid layouts
 *
 * Licensed GPLv3 for open source use
 * or Packery Commercial License for commercial use
 *
 * http://packery.metafizzy.co
 * Copyright 2016 Metafizzy
 */

! function (t, e) {
    "use strict";
    "function" == typeof define && define.amd ? define("jquery-bridget/jquery-bridget", ["jquery"], function (i) {
        e(t, i)
    }) : "object" == typeof module && module.exports ? module.exports = e(t, require("jquery")) : t.jQueryBridget = e(t, t.jQuery)
}(window, function (t, e) {
    "use strict";

    function i(i, s, a) {
        function h(t, e, n) {
            var o, s = "$()." + i + '("' + e + '")';
            return t.each(function (t, h) {
                var u = a.data(h, i);
                if (!u) return void r(i + " not initialized. Cannot call methods, i.e. " + s);
                var c = u[e];
                if (!c || "_" == e.charAt(0)) return void r(s + " is not a valid method");
                var d = c.apply(u, n);
                o = void 0 === o ? d : o
            }), void 0 !== o ? o : t
        }

        function u(t, e) {
            t.each(function (t, n) {
                var o = a.data(n, i);
                o ? (o.option(e), o._init()) : (o = new s(n, e), a.data(n, i, o))
            })
        }
        a = a || e || t.jQuery, a && (s.prototype.option || (s.prototype.option = function (t) {
            a.isPlainObject(t) && (this.options = a.extend(!0, this.options, t))
        }), a.fn[i] = function (t) {
            if ("string" == typeof t) {
                var e = o.call(arguments, 1);
                return h(this, t, e)
            }
            return u(this, t), this
        }, n(a))
    }

    function n(t) {
        !t || t && t.bridget || (t.bridget = i)
    }
    var o = Array.prototype.slice,
        s = t.console,
        r = "undefined" == typeof s ? function () {} : function (t) {
            s.error(t)
        };
    return n(e || t.jQuery), i
}),
function (t, e) {
    "use strict";
    "function" == typeof define && define.amd ? define("get-size/get-size", [], function () {
        return e()
    }) : "object" == typeof module && module.exports ? module.exports = e() : t.getSize = e()
}(window, function () {
    "use strict";

    function t(t) {
        var e = parseFloat(t),
            i = -1 == t.indexOf("%") && !isNaN(e);
        return i && e
    }

    function e() {}

    function i() {
        for (var t = {
                width: 0,
                height: 0,
                innerWidth: 0,
                innerHeight: 0,
                outerWidth: 0,
                outerHeight: 0
            }, e = 0; u > e; e++) {
            var i = h[e];
            t[i] = 0
        }
        return t
    }

    function n(t) {
        var e = getComputedStyle(t);
        return e || a("Style returned " + e + ". Are you running this code in a hidden iframe on Firefox? See http://bit.ly/getsizebug1"), e
    }

    function o() {
        if (!c) {
            c = !0;
            var e = document.createElement("div");
            e.style.width = "200px", e.style.padding = "1px 2px 3px 4px", e.style.borderStyle = "solid", e.style.borderWidth = "1px 2px 3px 4px", e.style.boxSizing = "border-box";
            var i = document.body || document.documentElement;
            i.appendChild(e);
            var o = n(e);
            s.isBoxSizeOuter = r = 200 == t(o.width), i.removeChild(e)
        }
    }

    function s(e) {
        if (o(), "string" == typeof e && (e = document.querySelector(e)), e && "object" == typeof e && e.nodeType) {
            var s = n(e);
            if ("none" == s.display) return i();
            var a = {};
            a.width = e.offsetWidth, a.height = e.offsetHeight;
            for (var c = a.isBorderBox = "border-box" == s.boxSizing, d = 0; u > d; d++) {
                var f = h[d],
                    l = s[f],
                    p = parseFloat(l);
                a[f] = isNaN(p) ? 0 : p
            }
            var g = a.paddingLeft + a.paddingRight,
                m = a.paddingTop + a.paddingBottom,
                y = a.marginLeft + a.marginRight,
                v = a.marginTop + a.marginBottom,
                _ = a.borderLeftWidth + a.borderRightWidth,
                x = a.borderTopWidth + a.borderBottomWidth,
                b = c && r,
                E = t(s.width);
            E !== !1 && (a.width = E + (b ? 0 : g + _));
            var T = t(s.height);
            return T !== !1 && (a.height = T + (b ? 0 : m + x)), a.innerWidth = a.width - (g + _), a.innerHeight = a.height - (m + x), a.outerWidth = a.width + y, a.outerHeight = a.height + v, a
        }
    }
    var r, a = "undefined" == typeof console ? e : function (t) {
            console.error(t)
        },
        h = ["paddingLeft", "paddingRight", "paddingTop", "paddingBottom", "marginLeft", "marginRight", "marginTop", "marginBottom", "borderLeftWidth", "borderRightWidth", "borderTopWidth", "borderBottomWidth"],
        u = h.length,
        c = !1;
    return s
}),
function (t, e) {
    "function" == typeof define && define.amd ? define("ev-emitter/ev-emitter", e) : "object" == typeof module && module.exports ? module.exports = e() : t.EvEmitter = e()
}(this, function () {
    function t() {}
    var e = t.prototype;
    return e.on = function (t, e) {
        if (t && e) {
            var i = this._events = this._events || {},
                n = i[t] = i[t] || [];
            return -1 == n.indexOf(e) && n.push(e), this
        }
    }, e.once = function (t, e) {
        if (t && e) {
            this.on(t, e);
            var i = this._onceEvents = this._onceEvents || {},
                n = i[t] = i[t] || {};
            return n[e] = !0, this
        }
    }, e.off = function (t, e) {
        var i = this._events && this._events[t];
        if (i && i.length) {
            var n = i.indexOf(e);
            return -1 != n && i.splice(n, 1), this
        }
    }, e.emitEvent = function (t, e) {
        var i = this._events && this._events[t];
        if (i && i.length) {
            var n = 0,
                o = i[n];
            e = e || [];
            for (var s = this._onceEvents && this._onceEvents[t]; o;) {
                var r = s && s[o];
                r && (this.off(t, o), delete s[o]), o.apply(this, e), n += r ? 0 : 1, o = i[n]
            }
            return this
        }
    }, t
}),
function (t, e) {
    "use strict";
    "function" == typeof define && define.amd ? define("desandro-matches-selector/matches-selector", e) : "object" == typeof module && module.exports ? module.exports = e() : t.matchesSelector = e()
}(window, function () {
    "use strict";
    var t = function () {
        var t = Element.prototype;
        if (t.matches) return "matches";
        if (t.matchesSelector) return "matchesSelector";
        for (var e = ["webkit", "moz", "ms", "o"], i = 0; i < e.length; i++) {
            var n = e[i],
                o = n + "MatchesSelector";
            if (t[o]) return o
        }
    }();
    return function (e, i) {
        return e[t](i)
    }
}),
function (t, e) {
    "function" == typeof define && define.amd ? define("fizzy-ui-utils/utils", ["desandro-matches-selector/matches-selector"], function (i) {
        return e(t, i)
    }) : "object" == typeof module && module.exports ? module.exports = e(t, require("desandro-matches-selector")) : t.fizzyUIUtils = e(t, t.matchesSelector)
}(window, function (t, e) {
    var i = {};
    i.extend = function (t, e) {
        for (var i in e) t[i] = e[i];
        return t
    }, i.modulo = function (t, e) {
        return (t % e + e) % e
    }, i.makeArray = function (t) {
        var e = [];
        if (Array.isArray(t)) e = t;
        else if (t && "number" == typeof t.length)
            for (var i = 0; i < t.length; i++) e.push(t[i]);
        else e.push(t);
        return e
    }, i.removeFrom = function (t, e) {
        var i = t.indexOf(e); - 1 != i && t.splice(i, 1)
    }, i.getParent = function (t, i) {
        for (; t != document.body;)
            if (t = t.parentNode, e(t, i)) return t
    }, i.getQueryElement = function (t) {
        return "string" == typeof t ? document.querySelector(t) : t
    }, i.handleEvent = function (t) {
        var e = "on" + t.type;
        this[e] && this[e](t)
    }, i.filterFindElements = function (t, n) {
        t = i.makeArray(t);
        var o = [];
        return t.forEach(function (t) {
            if (t instanceof HTMLElement) {
                if (!n) return void o.push(t);
                e(t, n) && o.push(t);
                for (var i = t.querySelectorAll(n), s = 0; s < i.length; s++) o.push(i[s])
            }
        }), o
    }, i.debounceMethod = function (t, e, i) {
        var n = t.prototype[e],
            o = e + "Timeout";
        t.prototype[e] = function () {
            var t = this[o];
            t && clearTimeout(t);
            var e = arguments,
                s = this;
            this[o] = setTimeout(function () {
                n.apply(s, e), delete s[o]
            }, i || 100)
        }
    }, i.docReady = function (t) {
        "complete" == document.readyState ? t() : document.addEventListener("DOMContentLoaded", t)
    }, i.toDashed = function (t) {
        return t.replace(/(.)([A-Z])/g, function (t, e, i) {
            return e + "-" + i
        }).toLowerCase()
    };
    var n = t.console;
    return i.htmlInit = function (e, o) {
        i.docReady(function () {
            var s = i.toDashed(o),
                r = "data-" + s,
                a = document.querySelectorAll("[" + r + "]"),
                h = document.querySelectorAll(".js-" + s),
                u = i.makeArray(a).concat(i.makeArray(h)),
                c = r + "-options",
                d = t.jQuery;
            u.forEach(function (t) {
                var i, s = t.getAttribute(r) || t.getAttribute(c);
                try {
                    i = s && JSON.parse(s)
                } catch (a) {
                    return void(n && n.error("Error parsing " + r + " on " + t.className + ": " + a))
                }
                var h = new e(t, i);
                d && d.data(t, o, h)
            })
        })
    }, i
}),
function (t, e) {
    "function" == typeof define && define.amd ? define("outlayer/item", ["ev-emitter/ev-emitter", "get-size/get-size"], e) : "object" == typeof module && module.exports ? module.exports = e(require("ev-emitter"), require("get-size")) : (t.Outlayer = {}, t.Outlayer.Item = e(t.EvEmitter, t.getSize))
}(window, function (t, e) {
    "use strict";

    function i(t) {
        for (var e in t) return !1;
        return e = null, !0
    }

    function n(t, e) {
        t && (this.element = t, this.layout = e, this.position = {
            x: 0,
            y: 0
        }, this._create())
    }

    function o(t) {
        return t.replace(/([A-Z])/g, function (t) {
            return "-" + t.toLowerCase()
        })
    }
    var s = document.documentElement.style,
        r = "string" == typeof s.transition ? "transition" : "WebkitTransition",
        a = "string" == typeof s.transform ? "transform" : "WebkitTransform",
        h = {
            WebkitTransition: "webkitTransitionEnd",
            transition: "transitionend"
        }[r],
        u = {
            transform: a,
            transition: r,
            transitionDuration: r + "Duration",
            transitionProperty: r + "Property",
            transitionDelay: r + "Delay"
        },
        c = n.prototype = Object.create(t.prototype);
    c.constructor = n, c._create = function () {
        this._transn = {
            ingProperties: {},
            clean: {},
            onEnd: {}
        }, this.css({
            position: "absolute"
        })
    }, c.handleEvent = function (t) {
        var e = "on" + t.type;
        this[e] && this[e](t)
    }, c.getSize = function () {
        this.size = e(this.element)
    }, c.css = function (t) {
        var e = this.element.style;
        for (var i in t) {
            var n = u[i] || i;
            e[n] = t[i]
        }
    }, c.getPosition = function () {
        var t = getComputedStyle(this.element),
            e = this.layout._getOption("originLeft"),
            i = this.layout._getOption("originTop"),
            n = t[e ? "left" : "right"],
            o = t[i ? "top" : "bottom"],
            s = this.layout.size,
            r = -1 != n.indexOf("%") ? parseFloat(n) / 100 * s.width : parseInt(n, 10),
            a = -1 != o.indexOf("%") ? parseFloat(o) / 100 * s.height : parseInt(o, 10);
        r = isNaN(r) ? 0 : r, a = isNaN(a) ? 0 : a, r -= e ? s.paddingLeft : s.paddingRight, a -= i ? s.paddingTop : s.paddingBottom, this.position.x = r, this.position.y = a
    }, c.layoutPosition = function () {
        var t = this.layout.size,
            e = {},
            i = this.layout._getOption("originLeft"),
            n = this.layout._getOption("originTop"),
            o = i ? "paddingLeft" : "paddingRight",
            s = i ? "left" : "right",
            r = i ? "right" : "left",
            a = this.position.x + t[o];
        e[s] = this.getXValue(a), e[r] = "";
        var h = n ? "paddingTop" : "paddingBottom",
            u = n ? "top" : "bottom",
            c = n ? "bottom" : "top",
            d = this.position.y + t[h];
        e[u] = this.getYValue(d), e[c] = "", this.css(e), this.emitEvent("layout", [this])
    }, c.getXValue = function (t) {
        var e = this.layout._getOption("horizontal");
        return this.layout.options.percentPosition && !e ? t / this.layout.size.width * 100 + "%" : t + "px"
    }, c.getYValue = function (t) {
        var e = this.layout._getOption("horizontal");
        return this.layout.options.percentPosition && e ? t / this.layout.size.height * 100 + "%" : t + "px"
    }, c._transitionTo = function (t, e) {
        this.getPosition();
        var i = this.position.x,
            n = this.position.y,
            o = parseInt(t, 10),
            s = parseInt(e, 10),
            r = o === this.position.x && s === this.position.y;
        if (this.setPosition(t, e), r && !this.isTransitioning) return void this.layoutPosition();
        var a = t - i,
            h = e - n,
            u = {};
        u.transform = this.getTranslate(a, h), this.transition({
            to: u,
            onTransitionEnd: {
                transform: this.layoutPosition
            },
            isCleaning: !0
        })
    }, c.getTranslate = function (t, e) {
        var i = this.layout._getOption("originLeft"),
            n = this.layout._getOption("originTop");
        return t = i ? t : -t, e = n ? e : -e, "translate3d(" + t + "px, " + e + "px, 0)"
    }, c.goTo = function (t, e) {
        this.setPosition(t, e), this.layoutPosition()
    }, c.moveTo = c._transitionTo, c.setPosition = function (t, e) {
        this.position.x = parseInt(t, 10), this.position.y = parseInt(e, 10)
    }, c._nonTransition = function (t) {
        this.css(t.to), t.isCleaning && this._removeStyles(t.to);
        for (var e in t.onTransitionEnd) t.onTransitionEnd[e].call(this)
    }, c.transition = function (t) {
        if (!parseFloat(this.layout.options.transitionDuration)) return void this._nonTransition(t);
        var e = this._transn;
        for (var i in t.onTransitionEnd) e.onEnd[i] = t.onTransitionEnd[i];
        for (i in t.to) e.ingProperties[i] = !0, t.isCleaning && (e.clean[i] = !0);
        if (t.from) {
            this.css(t.from);
            var n = this.element.offsetHeight;
            n = null
        }
        this.enableTransition(t.to), this.css(t.to), this.isTransitioning = !0
    };
    var d = "opacity," + o(a);
    c.enableTransition = function () {
        if (!this.isTransitioning) {
            var t = this.layout.options.transitionDuration;
            t = "number" == typeof t ? t + "ms" : t, this.css({
                transitionProperty: d,
                transitionDuration: t,
                transitionDelay: this.staggerDelay || 0
            }), this.element.addEventListener(h, this, !1)
        }
    }, c.onwebkitTransitionEnd = function (t) {
        this.ontransitionend(t)
    }, c.onotransitionend = function (t) {
        this.ontransitionend(t)
    };
    var f = {
        "-webkit-transform": "transform"
    };
    c.ontransitionend = function (t) {
        if (t.target === this.element) {
            var e = this._transn,
                n = f[t.propertyName] || t.propertyName;
            if (delete e.ingProperties[n], i(e.ingProperties) && this.disableTransition(), n in e.clean && (this.element.style[t.propertyName] = "", delete e.clean[n]), n in e.onEnd) {
                var o = e.onEnd[n];
                o.call(this), delete e.onEnd[n]
            }
            this.emitEvent("transitionEnd", [this])
        }
    }, c.disableTransition = function () {
        this.removeTransitionStyles(), this.element.removeEventListener(h, this, !1), this.isTransitioning = !1
    }, c._removeStyles = function (t) {
        var e = {};
        for (var i in t) e[i] = "";
        this.css(e)
    };
    var l = {
        transitionProperty: "",
        transitionDuration: "",
        transitionDelay: ""
    };
    return c.removeTransitionStyles = function () {
        this.css(l)
    }, c.stagger = function (t) {
        t = isNaN(t) ? 0 : t, this.staggerDelay = t + "ms"
    }, c.removeElem = function () {
        this.element.parentNode.removeChild(this.element), this.css({
            display: ""
        }), this.emitEvent("remove", [this])
    }, c.remove = function () {
        return r && parseFloat(this.layout.options.transitionDuration) ? (this.once("transitionEnd", function () {
            this.removeElem()
        }), void this.hide()) : void this.removeElem()
    }, c.reveal = function () {
        delete this.isHidden, this.css({
            display: ""
        });
        var t = this.layout.options,
            e = {},
            i = this.getHideRevealTransitionEndProperty("visibleStyle");
        e[i] = this.onRevealTransitionEnd, this.transition({
            from: t.hiddenStyle,
            to: t.visibleStyle,
            isCleaning: !0,
            onTransitionEnd: e
        })
    }, c.onRevealTransitionEnd = function () {
        this.isHidden || this.emitEvent("reveal")
    }, c.getHideRevealTransitionEndProperty = function (t) {
        var e = this.layout.options[t];
        if (e.opacity) return "opacity";
        for (var i in e) return i
    }, c.hide = function () {
        this.isHidden = !0, this.css({
            display: ""
        });
        var t = this.layout.options,
            e = {},
            i = this.getHideRevealTransitionEndProperty("hiddenStyle");
        e[i] = this.onHideTransitionEnd, this.transition({
            from: t.visibleStyle,
            to: t.hiddenStyle,
            isCleaning: !0,
            onTransitionEnd: e
        })
    }, c.onHideTransitionEnd = function () {
        this.isHidden && (this.css({
            display: "none"
        }), this.emitEvent("hide"))
    }, c.destroy = function () {
        this.css({
            position: "",
            left: "",
            right: "",
            top: "",
            bottom: "",
            transition: "",
            transform: ""
        })
    }, n
}),
function (t, e) {
    "use strict";
    "function" == typeof define && define.amd ? define("outlayer/outlayer", ["ev-emitter/ev-emitter", "get-size/get-size", "fizzy-ui-utils/utils", "./item"], function (i, n, o, s) {
        return e(t, i, n, o, s)
    }) : "object" == typeof module && module.exports ? module.exports = e(t, require("ev-emitter"), require("get-size"), require("fizzy-ui-utils"), require("./item")) : t.Outlayer = e(t, t.EvEmitter, t.getSize, t.fizzyUIUtils, t.Outlayer.Item)
}(window, function (t, e, i, n, o) {
    "use strict";

    function s(t, e) {
        var i = n.getQueryElement(t);
        if (!i) return void(h && h.error("Bad element for " + this.constructor.namespace + ": " + (i || t)));
        this.element = i, u && (this.$element = u(this.element)), this.options = n.extend({}, this.constructor.defaults), this.option(e);
        var o = ++d;
        this.element.outlayerGUID = o, f[o] = this, this._create();
        var s = this._getOption("initLayout");
        s && this.layout()
    }

    function r(t) {
        function e() {
            t.apply(this, arguments)
        }
        return e.prototype = Object.create(t.prototype), e.prototype.constructor = e, e
    }

    function a(t) {
        if ("number" == typeof t) return t;
        var e = t.match(/(^\d*\.?\d*)(\w*)/),
            i = e && e[1],
            n = e && e[2];
        if (!i.length) return 0;
        i = parseFloat(i);
        var o = p[n] || 1;
        return i * o
    }
    var h = t.console,
        u = t.jQuery,
        c = function () {},
        d = 0,
        f = {};
    s.namespace = "outlayer", s.Item = o, s.defaults = {
        containerStyle: {
            position: "relative"
        },
        initLayout: !0,
        originLeft: !0,
        originTop: !0,
        resize: !0,
        resizeContainer: !0,
        transitionDuration: "0.4s",
        hiddenStyle: {
            opacity: 0,
            transform: "scale(0.001)"
        },
        visibleStyle: {
            opacity: 1,
            transform: "scale(1)"
        }
    };
    var l = s.prototype;
    n.extend(l, e.prototype), l.option = function (t) {
        n.extend(this.options, t)
    }, l._getOption = function (t) {
        var e = this.constructor.compatOptions[t];
        return e && void 0 !== this.options[e] ? this.options[e] : this.options[t]
    }, s.compatOptions = {
        initLayout: "isInitLayout",
        horizontal: "isHorizontal",
        layoutInstant: "isLayoutInstant",
        originLeft: "isOriginLeft",
        originTop: "isOriginTop",
        resize: "isResizeBound",
        resizeContainer: "isResizingContainer"
    }, l._create = function () {
        this.reloadItems(), this.stamps = [], this.stamp(this.options.stamp), n.extend(this.element.style, this.options.containerStyle);
        var t = this._getOption("resize");
        t && this.bindResize()
    }, l.reloadItems = function () {
        this.items = this._itemize(this.element.children)
    }, l._itemize = function (t) {
        for (var e = this._filterFindItemElements(t), i = this.constructor.Item, n = [], o = 0; o < e.length; o++) {
            var s = e[o],
                r = new i(s, this);
            n.push(r)
        }
        return n
    }, l._filterFindItemElements = function (t) {
        return n.filterFindElements(t, this.options.itemSelector)
    }, l.getItemElements = function () {
        return this.items.map(function (t) {
            return t.element
        })
    }, l.layout = function () {
        this._resetLayout(), this._manageStamps();
        var t = this._getOption("layoutInstant"),
            e = void 0 !== t ? t : !this._isLayoutInited;
        this.layoutItems(this.items, e), this._isLayoutInited = !0
    }, l._init = l.layout, l._resetLayout = function () {
        this.getSize()
    }, l.getSize = function () {
        this.size = i(this.element)
    }, l._getMeasurement = function (t, e) {
        var n, o = this.options[t];
        o ? ("string" == typeof o ? n = this.element.querySelector(o) : o instanceof HTMLElement && (n = o), this[t] = n ? i(n)[e] : o) : this[t] = 0
    }, l.layoutItems = function (t, e) {
        t = this._getItemsForLayout(t), this._layoutItems(t, e), this._postLayout()
    }, l._getItemsForLayout = function (t) {
        return t.filter(function (t) {
            return !t.isIgnored
        })
    }, l._layoutItems = function (t, e) {
        if (this._emitCompleteOnItems("layout", t), t && t.length) {
            var i = [];
            t.forEach(function (t) {
                var n = this._getItemLayoutPosition(t);
                n.item = t, n.isInstant = e || t.isLayoutInstant, i.push(n)
            }, this), this._processLayoutQueue(i)
        }
    }, l._getItemLayoutPosition = function () {
        return {
            x: 0,
            y: 0
        }
    }, l._processLayoutQueue = function (t) {
        this.updateStagger(), t.forEach(function (t, e) {
            this._positionItem(t.item, t.x, t.y, t.isInstant, e)
        }, this)
    }, l.updateStagger = function () {
        var t = this.options.stagger;
        return null === t || void 0 === t ? void(this.stagger = 0) : (this.stagger = a(t), this.stagger)
    }, l._positionItem = function (t, e, i, n, o) {
        n ? t.goTo(e, i) : (t.stagger(o * this.stagger), t.moveTo(e, i))
    }, l._postLayout = function () {
        this.resizeContainer()
    }, l.resizeContainer = function () {
        var t = this._getOption("resizeContainer");
        if (t) {
            var e = this._getContainerSize();
            e && (this._setContainerMeasure(e.width, !0), this._setContainerMeasure(e.height, !1))
        }
    }, l._getContainerSize = c, l._setContainerMeasure = function (t, e) {
        if (void 0 !== t) {
            var i = this.size;
            i.isBorderBox && (t += e ? i.paddingLeft + i.paddingRight + i.borderLeftWidth + i.borderRightWidth : i.paddingBottom + i.paddingTop + i.borderTopWidth + i.borderBottomWidth), t = Math.max(t, 0), this.element.style[e ? "width" : "height"] = t + "px"
        }
    }, l._emitCompleteOnItems = function (t, e) {
        function i() {
            o.dispatchEvent(t + "Complete", null, [e])
        }

        function n() {
            r++, r == s && i()
        }
        var o = this,
            s = e.length;
        if (!e || !s) return void i();
        var r = 0;
        e.forEach(function (e) {
            e.once(t, n)
        })
    }, l.dispatchEvent = function (t, e, i) {
        var n = e ? [e].concat(i) : i;
        if (this.emitEvent(t, n), u)
            if (this.$element = this.$element || u(this.element), e) {
                var o = u.Event(e);
                o.type = t, this.$element.trigger(o, i)
            } else this.$element.trigger(t, i)
    }, l.ignore = function (t) {
        var e = this.getItem(t);
        e && (e.isIgnored = !0)
    }, l.unignore = function (t) {
        var e = this.getItem(t);
        e && delete e.isIgnored
    }, l.stamp = function (t) {
        t = this._find(t), t && (this.stamps = this.stamps.concat(t), t.forEach(this.ignore, this))
    }, l.unstamp = function (t) {
        t = this._find(t), t && t.forEach(function (t) {
            n.removeFrom(this.stamps, t), this.unignore(t)
        }, this)
    }, l._find = function (t) {
        return t ? ("string" == typeof t && (t = this.element.querySelectorAll(t)), t = n.makeArray(t)) : void 0
    }, l._manageStamps = function () {
        this.stamps && this.stamps.length && (this._getBoundingRect(), this.stamps.forEach(this._manageStamp, this))
    }, l._getBoundingRect = function () {
        var t = this.element.getBoundingClientRect(),
            e = this.size;
        this._boundingRect = {
            left: t.left + e.paddingLeft + e.borderLeftWidth,
            top: t.top + e.paddingTop + e.borderTopWidth,
            right: t.right - (e.paddingRight + e.borderRightWidth),
            bottom: t.bottom - (e.paddingBottom + e.borderBottomWidth)
        }
    }, l._manageStamp = c, l._getElementOffset = function (t) {
        var e = t.getBoundingClientRect(),
            n = this._boundingRect,
            o = i(t),
            s = {
                left: e.left - n.left - o.marginLeft,
                top: e.top - n.top - o.marginTop,
                right: n.right - e.right - o.marginRight,
                bottom: n.bottom - e.bottom - o.marginBottom
            };
        return s
    }, l.handleEvent = n.handleEvent, l.bindResize = function () {
        t.addEventListener("resize", this), this.isResizeBound = !0
    }, l.unbindResize = function () {
        t.removeEventListener("resize", this), this.isResizeBound = !1
    }, l.onresize = function () {
        this.resize()
    }, n.debounceMethod(s, "onresize", 100), l.resize = function () {
        this.isResizeBound && this.needsResizeLayout() && this.layout()
    }, l.needsResizeLayout = function () {
        var t = i(this.element),
            e = this.size && t;
        return e && t.innerWidth !== this.size.innerWidth
    }, l.addItems = function (t) {
        var e = this._itemize(t);
        return e.length && (this.items = this.items.concat(e)), e
    }, l.appended = function (t) {
        var e = this.addItems(t);
        e.length && (this.layoutItems(e, !0), this.reveal(e))
    }, l.prepended = function (t) {
        var e = this._itemize(t);
        if (e.length) {
            var i = this.items.slice(0);
            this.items = e.concat(i), this._resetLayout(), this._manageStamps(), this.layoutItems(e, !0), this.reveal(e), this.layoutItems(i)
        }
    }, l.reveal = function (t) {
        if (this._emitCompleteOnItems("reveal", t), t && t.length) {
            var e = this.updateStagger();
            t.forEach(function (t, i) {
                t.stagger(i * e), t.reveal()
            })
        }
    }, l.hide = function (t) {
        if (this._emitCompleteOnItems("hide", t), t && t.length) {
            var e = this.updateStagger();
            t.forEach(function (t, i) {
                t.stagger(i * e), t.hide()
            })
        }
    }, l.revealItemElements = function (t) {
        var e = this.getItems(t);
        this.reveal(e)
    }, l.hideItemElements = function (t) {
        var e = this.getItems(t);
        this.hide(e)
    }, l.getItem = function (t) {
        for (var e = 0; e < this.items.length; e++) {
            var i = this.items[e];
            if (i.element == t) return i
        }
    }, l.getItems = function (t) {
        t = n.makeArray(t);
        var e = [];
        return t.forEach(function (t) {
            var i = this.getItem(t);
            i && e.push(i)
        }, this), e
    }, l.remove = function (t) {
        var e = this.getItems(t);
        this._emitCompleteOnItems("remove", e), e && e.length && e.forEach(function (t) {
            t.remove(), n.removeFrom(this.items, t)
        }, this)
    }, l.destroy = function () {
        var t = this.element.style;
        t.height = "", t.position = "", t.width = "", this.items.forEach(function (t) {
            t.destroy()
        }), this.unbindResize();
        var e = this.element.outlayerGUID;
        delete f[e], delete this.element.outlayerGUID, u && u.removeData(this.element, this.constructor.namespace)
    }, s.data = function (t) {
        t = n.getQueryElement(t);
        var e = t && t.outlayerGUID;
        return e && f[e]
    }, s.create = function (t, e) {
        var i = r(s);
        return i.defaults = n.extend({}, s.defaults), n.extend(i.defaults, e), i.compatOptions = n.extend({}, s.compatOptions), i.namespace = t, i.data = s.data, i.Item = r(o), n.htmlInit(i, t), u && u.bridget && u.bridget(t, i), i
    };
    var p = {
        ms: 1,
        s: 1e3
    };
    return s.Item = o, s
}),
function (t, e) {
    "function" == typeof define && define.amd ? define("packery/js/rect", e) : "object" == typeof module && module.exports ? module.exports = e() : (t.Packery = t.Packery || {}, t.Packery.Rect = e())
}(window, function () {
    "use strict";

    function t(e) {
        for (var i in t.defaults) this[i] = t.defaults[i];
        for (i in e) this[i] = e[i]
    }
    t.defaults = {
        x: 0,
        y: 0,
        width: 0,
        height: 0
    };
    var e = t.prototype;
    return e.contains = function (t) {
        var e = t.width || 0,
            i = t.height || 0;
        return this.x <= t.x && this.y <= t.y && this.x + this.width >= t.x + e && this.y + this.height >= t.y + i
    }, e.overlaps = function (t) {
        var e = this.x + this.width,
            i = this.y + this.height,
            n = t.x + t.width,
            o = t.y + t.height;
        return this.x < n && e > t.x && this.y < o && i > t.y
    }, e.getMaximalFreeRects = function (e) {
        if (!this.overlaps(e)) return !1;
        var i, n = [],
            o = this.x + this.width,
            s = this.y + this.height,
            r = e.x + e.width,
            a = e.y + e.height;
        return this.y < e.y && (i = new t({
            x: this.x,
            y: this.y,
            width: this.width,
            height: e.y - this.y
        }), n.push(i)), o > r && (i = new t({
            x: r,
            y: this.y,
            width: o - r,
            height: this.height
        }), n.push(i)), s > a && (i = new t({
            x: this.x,
            y: a,
            width: this.width,
            height: s - a
        }), n.push(i)), this.x < e.x && (i = new t({
            x: this.x,
            y: this.y,
            width: e.x - this.x,
            height: this.height
        }), n.push(i)), n
    }, e.canFit = function (t) {
        return this.width >= t.width && this.height >= t.height
    }, t
}),
function (t, e) {
    if ("function" == typeof define && define.amd) define("packery/js/packer", ["./rect"], e);
    else if ("object" == typeof module && module.exports) module.exports = e(require("./rect"));
    else {
        var i = t.Packery = t.Packery || {};
        i.Packer = e(i.Rect)
    }
}(window, function (t) {
    "use strict";

    function e(t, e, i) {
        this.width = t || 0, this.height = e || 0, this.sortDirection = i || "downwardLeftToRight", this.reset()
    }
    var i = e.prototype;
    i.reset = function () {
        this.spaces = [];
        var e = new t({
            x: 0,
            y: 0,
            width: this.width,
            height: this.height
        });
        this.spaces.push(e), this.sorter = n[this.sortDirection] || n.downwardLeftToRight
    }, i.pack = function (t) {
        for (var e = 0; e < this.spaces.length; e++) {
            var i = this.spaces[e];
            if (i.canFit(t)) {
                this.placeInSpace(t, i);
                break
            }
        }
    }, i.columnPack = function (t) {
        for (var e = 0; e < this.spaces.length; e++) {
            var i = this.spaces[e],
                n = i.x <= t.x && i.x + i.width >= t.x + t.width && i.height >= t.height - .01;
            if (n) {
                t.y = i.y, this.placed(t);
                break
            }
        }
    }, i.rowPack = function (t) {
        for (var e = 0; e < this.spaces.length; e++) {
            var i = this.spaces[e],
                n = i.y <= t.y && i.y + i.height >= t.y + t.height && i.width >= t.width - .01;
            if (n) {
                t.x = i.x, this.placed(t);
                break
            }
        }
    }, i.placeInSpace = function (t, e) {
        t.x = e.x, t.y = e.y, this.placed(t)
    }, i.placed = function (t) {
        for (var e = [], i = 0; i < this.spaces.length; i++) {
            var n = this.spaces[i],
                o = n.getMaximalFreeRects(t);
            o ? e.push.apply(e, o) : e.push(n)
        }
        this.spaces = e, this.mergeSortSpaces()
    }, i.mergeSortSpaces = function () {
        e.mergeRects(this.spaces), this.spaces.sort(this.sorter)
    }, i.addSpace = function (t) {
        this.spaces.push(t), this.mergeSortSpaces()
    }, e.mergeRects = function (t) {
        var e = 0,
            i = t[e];
        t: for (; i;) {
            for (var n = 0, o = t[e + n]; o;) {
                if (o == i) n++;
                else {
                    if (o.contains(i)) {
                        t.splice(e, 1), i = t[e];
                        continue t
                    }
                    i.contains(o) ? t.splice(e + n, 1) : n++
                }
                o = t[e + n]
            }
            e++, i = t[e]
        }
        return t
    };
    var n = {
        downwardLeftToRight: function (t, e) {
            return t.y - e.y || t.x - e.x
        },
        rightwardTopToBottom: function (t, e) {
            return t.x - e.x || t.y - e.y
        }
    };
    return e
}),
function (t, e) {
    "function" == typeof define && define.amd ? define("packery/js/item", ["outlayer/outlayer", "./rect"], e) : "object" == typeof module && module.exports ? module.exports = e(require("outlayer"), require("./rect")) : t.Packery.Item = e(t.Outlayer, t.Packery.Rect)
}(window, function (t, e) {
    "use strict";
    var i = document.documentElement.style,
        n = "string" == typeof i.transform ? "transform" : "WebkitTransform",
        o = function () {
            t.Item.apply(this, arguments)
        },
        s = o.prototype = Object.create(t.Item.prototype),
        r = s._create;
    s._create = function () {
        r.call(this), this.rect = new e
    };
    var a = s.moveTo;
    return s.moveTo = function (t, e) {
        var i = Math.abs(this.position.x - t),
            n = Math.abs(this.position.y - e),
            o = this.layout.dragItemCount && !this.isPlacing && !this.isTransitioning && 1 > i && 1 > n;
        return o ? void this.goTo(t, e) : void a.apply(this, arguments)
    }, s.enablePlacing = function () {
        this.removeTransitionStyles(), this.isTransitioning && n && (this.element.style[n] = "none"), this.isTransitioning = !1, this.getSize(), this.layout._setRectSize(this.element, this.rect), this.isPlacing = !0
    }, s.disablePlacing = function () {
        this.isPlacing = !1
    }, s.removeElem = function () {
        this.element.parentNode.removeChild(this.element), this.layout.packer.addSpace(this.rect), this.emitEvent("remove", [this])
    }, s.showDropPlaceholder = function () {
        var t = this.dropPlaceholder;
        t || (t = this.dropPlaceholder = document.createElement("div"), t.className = "packery-drop-placeholder", t.style.position = "absolute"), t.style.width = this.size.width + "px", t.style.height = this.size.height + "px", this.positionDropPlaceholder(), this.layout.element.appendChild(t)
    }, s.positionDropPlaceholder = function () {
        this.dropPlaceholder.style[n] = "translate(" + this.rect.x + "px, " + this.rect.y + "px)"
    }, s.hideDropPlaceholder = function () {
        var t = this.dropPlaceholder.parentNode;
        t && t.removeChild(this.dropPlaceholder)
    }, o
}),
function (t, e) {
    "function" == typeof define && define.amd ? define(["get-size/get-size", "outlayer/outlayer", "packery/js/rect", "packery/js/packer", "packery/js/item"], e) : "object" == typeof module && module.exports ? module.exports = e(require("get-size"), require("outlayer"), require("./rect"), require("./packer"), require("./item")) : t.Packery = e(t.getSize, t.Outlayer, t.Packery.Rect, t.Packery.Packer, t.Packery.Item)
}(window, function (t, e, i, n, o) {
    "use strict";

    function s(t, e) {
        return t.position.y - e.position.y || t.position.x - e.position.x
    }

    function r(t, e) {
        return t.position.x - e.position.x || t.position.y - e.position.y
    }

    function a(t, e) {
        var i = e.x - t.x,
            n = e.y - t.y;
        return Math.sqrt(i * i + n * n)
    }
    i.prototype.canFit = function (t) {
        return this.width >= t.width - 1 && this.height >= t.height - 1
    };
    var h = e.create("packery");
    h.Item = o;
    var u = h.prototype;
    u._create = function () {
        e.prototype._create.call(this), this.packer = new n, this.shiftPacker = new n, this.isEnabled = !0, this.dragItemCount = 0;
        var t = this;
        this.handleDraggabilly = {
            dragStart: function () {
                t.itemDragStart(this.element)
            },
            dragMove: function () {
                t.itemDragMove(this.element, this.position.x, this.position.y)
            },
            dragEnd: function () {
                t.itemDragEnd(this.element)
            }
        }, this.handleUIDraggable = {
            start: function (e, i) {
                i && t.itemDragStart(e.currentTarget)
            },
            drag: function (e, i) {
                i && t.itemDragMove(e.currentTarget, i.position.left, i.position.top)
            },
            stop: function (e, i) {
                i && t.itemDragEnd(e.currentTarget)
            }
        }
    }, u._resetLayout = function () {
        this.getSize(), this._getMeasurements();
        var t, e, i;
        this._getOption("horizontal") ? (t = 1 / 0, e = this.size.innerHeight + this.gutter, i = "rightwardTopToBottom") : (t = this.size.innerWidth + this.gutter, e = 1 / 0, i = "downwardLeftToRight"), this.packer.width = this.shiftPacker.width = t, this.packer.height = this.shiftPacker.height = e, this.packer.sortDirection = this.shiftPacker.sortDirection = i, this.packer.reset(), this.maxY = 0, this.maxX = 0
    }, u._getMeasurements = function () {
        this._getMeasurement("columnWidth", "width"), this._getMeasurement("rowHeight", "height"), this._getMeasurement("gutter", "width")
    }, u._getItemLayoutPosition = function (t) {
        if (this._setRectSize(t.element, t.rect), this.isShifting || this.dragItemCount > 0) {
            var e = this._getPackMethod();
            this.packer[e](t.rect)
        } else this.packer.pack(t.rect);
        return this._setMaxXY(t.rect), t.rect
    }, u.shiftLayout = function () {
        this.isShifting = !0, this.layout(), delete this.isShifting
    }, u._getPackMethod = function () {
        return this._getOption("horizontal") ? "rowPack" : "columnPack"
    }, u._setMaxXY = function (t) {
        this.maxX = Math.max(t.x + t.width, this.maxX), this.maxY = Math.max(t.y + t.height, this.maxY)
    }, u._setRectSize = function (e, i) {
        var n = t(e),
            o = n.outerWidth,
            s = n.outerHeight;
        (o || s) && (o = this._applyGridGutter(o, this.columnWidth), s = this._applyGridGutter(s, this.rowHeight)), i.width = Math.min(o, this.packer.width), i.height = Math.min(s, this.packer.height)
    }, u._applyGridGutter = function (t, e) {
        if (!e) return t + this.gutter;
        e += this.gutter;
        var i = t % e,
            n = i && 1 > i ? "round" : "ceil";
        return t = Math[n](t / e) * e
    }, u._getContainerSize = function () {
        return this._getOption("horizontal") ? {
            width: this.maxX - this.gutter
        } : {
            height: this.maxY - this.gutter
        }
    }, u._manageStamp = function (t) {
        var e, n = this.getItem(t);
        if (n && n.isPlacing) e = n.rect;
        else {
            var o = this._getElementOffset(t);
            e = new i({
                x: this._getOption("originLeft") ? o.left : o.right,
                y: this._getOption("originTop") ? o.top : o.bottom
            })
        }
        this._setRectSize(t, e), this.packer.placed(e), this._setMaxXY(e)
    }, u.sortItemsByPosition = function () {
        var t = this._getOption("horizontal") ? r : s;
        this.items.sort(t)
    }, u.fit = function (t, e, i) {
        var n = this.getItem(t);
        n && (this.stamp(n.element), n.enablePlacing(), this.updateShiftTargets(n), e = void 0 === e ? n.rect.x : e, i = void 0 === i ? n.rect.y : i, this.shift(n, e, i), this._bindFitEvents(n), n.moveTo(n.rect.x, n.rect.y), this.shiftLayout(), this.unstamp(n.element), this.sortItemsByPosition(), n.disablePlacing())
    }, u._bindFitEvents = function (t) {
        function e() {
            n++, 2 == n && i.dispatchEvent("fitComplete", null, [t])
        }
        var i = this,
            n = 0;
        t.once("layout", e), this.once("layoutComplete", e)
    }, u.resize = function () {
        this.isResizeBound && this.needsResizeLayout() && (this.options.shiftPercentResize ? this.resizeShiftPercentLayout() : this.layout())
    }, u.needsResizeLayout = function () {
        var e = t(this.element),
            i = this._getOption("horizontal") ? "innerHeight" : "innerWidth";
        return e[i] != this.size[i]
    }, u.resizeShiftPercentLayout = function () {
        var e = this._getItemsForLayout(this.items),
            i = this._getOption("horizontal"),
            n = i ? "y" : "x",
            o = i ? "height" : "width",
            s = i ? "rowHeight" : "columnWidth",
            r = i ? "innerHeight" : "innerWidth",
            a = this[s];
        if (a = a && a + this.gutter) {
            this._getMeasurements();
            var h = this[s] + this.gutter;
            e.forEach(function (t) {
                var e = Math.round(t.rect[n] / a);
                t.rect[n] = e * h
            })
        } else {
            var u = t(this.element)[r] + this.gutter,
                c = this.packer[o];
            e.forEach(function (t) {
                t.rect[n] = t.rect[n] / c * u
            })
        }
        this.shiftLayout()
    }, u.itemDragStart = function (t) {
        if (this.isEnabled) {
            this.stamp(t);
            var e = this.getItem(t);
            e && (e.enablePlacing(), e.showDropPlaceholder(), this.dragItemCount++, this.updateShiftTargets(e))
        }
    }, u.updateShiftTargets = function (t) {
        this.shiftPacker.reset(), this._getBoundingRect();
        var e = this._getOption("originLeft"),
            n = this._getOption("originTop");
        this.stamps.forEach(function (t) {
            var o = this.getItem(t);
            if (!o || !o.isPlacing) {
                var s = this._getElementOffset(t),
                    r = new i({
                        x: e ? s.left : s.right,
                        y: n ? s.top : s.bottom
                    });
                this._setRectSize(t, r), this.shiftPacker.placed(r)
            }
        }, this);
        var o = this._getOption("horizontal"),
            s = o ? "rowHeight" : "columnWidth",
            r = o ? "height" : "width";
        this.shiftTargetKeys = [], this.shiftTargets = [];
        var a, h = this[s];
        if (h = h && h + this.gutter) {
            var u = Math.ceil(t.rect[r] / h),
                c = Math.floor((this.shiftPacker[r] + this.gutter) / h);
            a = (c - u) * h;
            for (var d = 0; c > d; d++) {
                var f = o ? 0 : d * h,
                    l = o ? d * h : 0;
                this._addShiftTarget(f, l, a)
            }
        } else a = this.shiftPacker[r] + this.gutter - t.rect[r], this._addShiftTarget(0, 0, a);
        var p = this._getItemsForLayout(this.items),
            g = this._getPackMethod();
        p.forEach(function (t) {
            var e = t.rect;
            this._setRectSize(t.element, e), this.shiftPacker[g](e), this._addShiftTarget(e.x, e.y, a);
            var i = o ? e.x + e.width : e.x,
                n = o ? e.y : e.y + e.height;
            if (this._addShiftTarget(i, n, a), h)
                for (var s = Math.round(e[r] / h), u = 1; s > u; u++) {
                    var c = o ? i : e.x + h * u,
                        d = o ? e.y + h * u : n;
                    this._addShiftTarget(c, d, a)
                }
        }, this)
    }, u._addShiftTarget = function (t, e, i) {
        var n = this._getOption("horizontal") ? e : t;
        if (!(0 !== n && n > i)) {
            var o = t + "," + e,
                s = -1 != this.shiftTargetKeys.indexOf(o);
            s || (this.shiftTargetKeys.push(o), this.shiftTargets.push({
                x: t,
                y: e
            }))
        }
    }, u.shift = function (t, e, i) {
        var n, o = 1 / 0,
            s = {
                x: e,
                y: i
            };
        this.shiftTargets.forEach(function (t) {
            var e = a(t, s);
            o > e && (n = t, o = e)
        }), t.rect.x = n.x, t.rect.y = n.y
    };
    var c = 120;
    u.itemDragMove = function (t, e, i) {
        function n() {
            s.shift(o, e, i), o.positionDropPlaceholder(), s.layout()
        }
        var o = this.isEnabled && this.getItem(t);
        if (o) {
            e -= this.size.paddingLeft, i -= this.size.paddingTop;
            var s = this,
                r = new Date;
            this._itemDragTime && r - this._itemDragTime < c ? (clearTimeout(this.dragTimeout), this.dragTimeout = setTimeout(n, c)) : (n(), this._itemDragTime = r)
        }
    }, u.itemDragEnd = function (t) {
        function e() {
            n++, 2 == n && (i.element.classList.remove("is-positioning-post-drag"), i.hideDropPlaceholder(), o.dispatchEvent("dragItemPositioned", null, [i]))
        }
        var i = this.isEnabled && this.getItem(t);
        if (i) {
            clearTimeout(this.dragTimeout), i.element.classList.add("is-positioning-post-drag");
            var n = 0,
                o = this;
            i.once("layout", e), this.once("layoutComplete", e), i.moveTo(i.rect.x, i.rect.y), this.layout(), this.dragItemCount = Math.max(0, this.dragItemCount - 1), this.sortItemsByPosition(), i.disablePlacing(), this.unstamp(i.element)
        }
    }, u.bindDraggabillyEvents = function (t) {
        this._bindDraggabillyEvents(t, "on")
    }, u.unbindDraggabillyEvents = function (t) {
        this._bindDraggabillyEvents(t, "off")
    }, u._bindDraggabillyEvents = function (t, e) {
        var i = this.handleDraggabilly;
        t[e]("dragStart", i.dragStart), t[e]("dragMove", i.dragMove), t[e]("dragEnd", i.dragEnd)
    }, u.bindUIDraggableEvents = function (t) {
        this._bindUIDraggableEvents(t, "on")
    }, u.unbindUIDraggableEvents = function (t) {
        this._bindUIDraggableEvents(t, "off")
    }, u._bindUIDraggableEvents = function (t, e) {
        var i = this.handleUIDraggable;
        t[e]("dragstart", i.start)[e]("drag", i.drag)[e]("dragstop", i.stop)
    };
    var d = u.destroy;
    return u.destroy = function () {
        d.apply(this, arguments), this.isEnabled = !1
    }, h.Rect = i, h.Packer = n, h
});


/*!
 * webticker
 */
! function (i) {
    function t(t) {
        var e = 0;
        return t.children("li").each(function () {
            e += i(this).outerWidth(!0)
        }), e
    }

    function e(t) {
        return Math.max.apply(Math, t.children().map(function () {
            return i(this).width()
        }).get())
    }

    function s(i) {
        var t = i.data("settings") || {
                direction: "left",
                speed: 50
            },
            e = i.children().first(),
            s = Math.abs(-i.css(t.direction).replace("px", "").replace("auto", "0") - e.outerWidth(!0)),
            n = 1e3 * s / t.speed,
            r = {};
        return r[t.direction] = i.css(t.direction).replace("px", "").replace("auto", "0") - s, {
            css: r,
            time: n
        }
    }

    function n(i) {
        var t = i.data("settings") || {
            direction: "left"
        };
        i.css("transition-duration", "0s").css(t.direction, "0");
        var e = i.children().first();
        e.hasClass("webticker-init") ? e.remove() : i.children().last().after(e)
    }

    function r(i, t) {
        var e = i.data("settings") || {
            direction: "left"
        };
        "undefined" == typeof t && (t = !1), t && n(i);
        var a = s(i);
        i.animate(a.css, a.time, "linear", function () {
            i.css(e.direction, "0"), r(i, !0)
        })
    }

    function a(i, t) {
        "undefined" == typeof t && (t = !1), t && n(i);
        var e = s(i),
            r = e.time / 1e3;
        r += "s", i.css(e.css).css("transition-duration", r)
    }

    function c(t, e, s) {
        var n = [];
        i.get(t, function (t) {
            var r = i(t);
            r.find("item").each(function () {
                var t = i(this),
                    e = {
                        title: t.find("title").text(),
                        link: t.find("link").text()
                    },
                    s = '<li><a href="' + e.link + '"">' + e.title + "</a></li>";
                n += s
            }), s.webTicker("update", n, e)
        })
    }

    function l(s, n) {
        if (s.children("li").length < 1) return window.console, !1;
        var r = s.data("settings");
        r.duplicateLoops = r.duplicateLoops || 0, s.width("auto");
        var a = 0;
        s.children("li").each(function () {
            a += i(this).outerWidth(!0)
        });
        var c, l = s.find("li:first").height();
        if (r.duplicate) {
            c = e(s);
            for (var o = 0; a - c < s.parent().width() || 1 === s.children().length || o < r.duplicateLoops;) {
                var d = s.children().clone();
                s.append(d), a = 0, a = t(s), c = e(s), o++
            }
            r.duplicateLoops = o
        } else {
            var h = s.parent().width() - a;
            h += s.find("li:first").width(), s.find(".ticker-spacer").length > 0 ? s.find(".ticker-spacer").width(h) : s.append('<li class="ticker-spacer" style="float: ' + r.direction + ";width:" + h + "px;height:" + l + 'px;"></li>')
        }
        r.startEmpty && n && s.prepend('<li class="webticker-init" style="float: ' + r.direction + ";width:" + s.parent().width() + "px;height:" + l + 'px;"></li>'), a = 0, a = t(s), s.width(a + 200);
        var f = 0;
        for (f = t(s); f >= s.width();) s.width(s.width() + 200), f = 0, f = t(s);
        return !0
    }
    var o = function () {
            var i = document.createElement("p").style,
                t = ["ms", "O", "Moz", "Webkit"];
            if ("" === i.transition) return !0;
            for (; t.length;)
                if (t.pop() + "Transition" in i) return !0;
            return !1
        }(),
        d = {
            init: function (t) {
                return t = jQuery.extend({
                    speed: 50,
                    direction: "left",
                    moving: !0,
                    startEmpty: !0,
                    duplicate: !1,
                    rssurl: !1,
                    hoverpause: !0,
                    rssfrequency: 0,
                    updatetype: "reset",
                    transition: "linear",
                    height: "30px",
                    maskleft: "",
                    maskright: "",
                    maskwidth: 0
                }, t), this.each(function () {
                    jQuery(this).data("settings", t);
                    var e = jQuery(this),
                        s = e.wrap('<div class="mask"></div>');
                    s.after('<span class="tickeroverlay-left"> </span><span class="tickeroverlay-right"> </span>');
                    var n, d = e.parent().wrap('<div class="tickercontainer"></div>');
                    if (i(window).resize(function () {
                            clearTimeout(n), n = setTimeout(function () {
                                console.log("window was resized"), l(e, !1)
                            }, 500)
                        }), e.children("li").css("white-space", "nowrap"), e.children("li").css("float", t.direction), e.children("li").css("padding", "0 7px"), e.children("li").css("line-height", t.height), s.css("position", "relative"), s.css("overflow", "hidden"), e.closest(".tickercontainer").css("height", t.height), e.closest(".tickercontainer").css("overflow", "hidden"), e.css("float", t.direction), e.css("position", "relative"), e.css("font", "bold 10px Verdana"), e.css("list-style-type", "none"), e.css("margin", "0"), e.css("padding", "0"), "" !== t.maskleft && "" !== t.maskright) {
                        var h = 'url("' + t.maskleft + '")';
                        d.find(".tickeroverlay-left").css("background-image", h), d.find(".tickeroverlay-left").css("display", "block"), d.find(".tickeroverlay-left").css("pointer-events", "none"), d.find(".tickeroverlay-left").css("position", "absolute"), d.find(".tickeroverlay-left").css("z-index", "30"), d.find(".tickeroverlay-left").css("height", t.height), d.find(".tickeroverlay-left").css("width", t.maskwidth), d.find(".tickeroverlay-left").css("top", "0"), d.find(".tickeroverlay-left").css("left", "-2px"), h = 'url("' + t.maskright + '")', d.find(".tickeroverlay-right").css("background-image", h), d.find(".tickeroverlay-right").css("display", "block"), d.find(".tickeroverlay-right").css("pointer-events", "none"), d.find(".tickeroverlay-right").css("position", "absolute"), d.find(".tickeroverlay-right").css("z-index", "30"), d.find(".tickeroverlay-right").css("height", t.height), d.find(".tickeroverlay-right").css("width", t.maskwidth), d.find(".tickeroverlay-right").css("top", "0"), d.find(".tickeroverlay-right").css("right", "-2px")
                    } else d.find(".tickeroverlay-left").css("display", "none"), d.find(".tickeroverlay-right").css("display", "none");
                    e.children("li").last().addClass("last");
                    var f = l(e, !0);
                    t.rssurl && (c(t.rssurl, t.type, e), t.rssfrequency > 0 && window.setInterval(function () {
                        c(t.rssurl, t.type, e)
                    }, 1e3 * t.rssfrequency * 60)), o ? (e.css("transition-timing-function", t.transition), e.css("transition-duration", "0s").css(t.direction, "0"), f && a(e, !1), e.on("transitionend webkitTransitionEnd oTransitionEnd otransitionend", function (t) {
                        return !!e.is(t.target) && void a(i(this), !0)
                    })) : f && r(i(this)), t.hoverpause && e.hover(function () {
                        if (o) {
                            var e = i(this).css(t.direction);
                            i(this).css("transition-duration", "0s").css(t.direction, e)
                        } else jQuery(this).stop()
                    }, function () {
                        jQuery(this).data("settings").moving && (o ? a(i(this), !1) : r(e))
                    })
                })
            },
            stop: function () {
                var t = i(this).data("settings");
                if (t.moving) return t.moving = !1, this.each(function () {
                    if (o) {
                        var e = i(this).css(t.direction);
                        i(this).css("transition-duration", "0s").css(t.direction, e)
                    } else i(this).stop()
                })
            },
            cont: function () {
                var t = i(this).data("settings");
                if (!t.moving) return t.moving = !0, this.each(function () {
                    o ? a(i(this), !1) : r(i(this))
                })
            },
            transition: function (t) {
                var e = i(this);
                o && e.css("transition-timing-function", t)
            },
            update: function (e, s, n, r) {
                s = s || "reset", "undefined" == typeof n && (n = !0), "undefined" == typeof r && (r = !1), "string" == typeof e && (e = i(e));
                var a = i(this);
                a.webTicker("stop");
                var c = i(this).data("settings");
                if ("reset" === s) a.html(e), l(a, !0);
                else if ("swap" === s) {
                    var o, d, h, f;
                    if (window.console, a.children("li").length < 1) a.html(e), a.css(c.direction, "0"), l(a, !0);
                    else if (c.duplicate === !0) {
                        a.children("li").addClass("old");
                        for (var p = e.length - 1; p >= 0; p--) o = i(e[p]).data("update"), d = a.find('[data-update="' + o + '"]'), d.length < 1 ? n && (0 === a.find(".ticker-spacer:first-child").length && a.find(".ticker-spacer").length > 0 ? a.children("li.ticker-spacer").before(e[p]) : (h = i(e[p]), p === e.length - 1 && h.addClass("last"), a.find("last").after(h), a.find("last").removeClass("last"))) : a.find('[data-update="' + o + '"]').replaceWith(e[p]);
                        a.children("li.webticker-init, li.ticker-spacer").removeClass("old"), r && a.children("li").remove(".old"), f = 0, f = t(a), a.width(f + 200), a.find("li.webticker-init").length < 1 && (c.startEmpty = !1), a.html(e), a.children("li").css("white-space", "nowrap"), a.children("li").css("float", c.direction), a.children("li").css("padding", "0 7px"), a.children("li").css("line-height", c.height), l(a, !0)
                    } else {
                        a.children("li").addClass("old");
                        for (var u = 0; u < e.length; u++) o = i(e[u]).data("update"), d = a.find('[data-update="' + o + '"]'), d.length < 1 ? n && (0 === a.find(".ticker-spacer:first-child").length && a.find(".ticker-spacer").length > 0 ? a.children("li.ticker-spacer").before(e[u]) : (h = i(e[u]), u === e.length - 1 && h.addClass("last"), a.find(".old.last").after(h), a.find(".old.last").removeClass("last"))) : a.find('[data-update="' + o + '"]').replaceWith(e[u]);
                        a.children("li.webticker-init, li.ticker-spacer").removeClass("old"), a.children("li").css("white-space", "nowrap"), a.children("li").css("float", c.direction), a.children("li").css("padding", "0 7px"), a.children("li").css("line-height", c.height), r && a.children("li").remove(".old"), f = 0, f = t(a), a.width(f + 200)
                    }
                }
                a.webTicker("cont")
            }
        };
    i.fn.webTicker = function (t) {
        return d[t] ? d[t].apply(this, Array.prototype.slice.call(arguments, 1)) : "object" != typeof t && t ? void i.error("Method " + t + " does not exist on jQuery.webTicker") : d.init.apply(this, arguments)
    }
}(jQuery);

/*!
 * imagesLoaded PACKAGED v4.1.1
 * JavaScript is all like "You images are done yet or what?"
 * MIT License
 */

/**
 * EvEmitter v1.0.3
 * Lil' event emitter
 * MIT License
 */

/* jshint unused: true, undef: true, strict: true */

(function (global, factory) {
    // universal module definition
    /* jshint strict: false */
    /* globals define, module, window */
    if (typeof define == 'function' && define.amd) {
        // AMD - RequireJS
        define('ev-emitter/ev-emitter', factory);
    } else if (typeof module == 'object' && module.exports) {
        // CommonJS - Browserify, Webpack
        module.exports = factory();
    } else {
        // Browser globals
        global.EvEmitter = factory();
    }

}(typeof window != 'undefined' ? window : this, function () {


    function EvEmitter() {}

    var proto = EvEmitter.prototype;

    proto.on = function (eventName, listener) {
        if (!eventName || !listener) {
            return;
        }
        // set events hash
        var events = this._events = this._events || {};
        // set listeners array
        var listeners = events[eventName] = events[eventName] || [];
        // only add once
        if (listeners.indexOf(listener) == -1) {
            listeners.push(listener);
        }

        return this;
    };

    proto.once = function (eventName, listener) {
        if (!eventName || !listener) {
            return;
        }
        // add event
        this.on(eventName, listener);
        // set once flag
        // set onceEvents hash
        var onceEvents = this._onceEvents = this._onceEvents || {};
        // set onceListeners object
        var onceListeners = onceEvents[eventName] = onceEvents[eventName] || {};
        // set flag
        onceListeners[listener] = true;

        return this;
    };

    proto.off = function (eventName, listener) {
        var listeners = this._events && this._events[eventName];
        if (!listeners || !listeners.length) {
            return;
        }
        var index = listeners.indexOf(listener);
        if (index != -1) {
            listeners.splice(index, 1);
        }

        return this;
    };

    proto.emitEvent = function (eventName, args) {
        var listeners = this._events && this._events[eventName];
        if (!listeners || !listeners.length) {
            return;
        }
        var i = 0;
        var listener = listeners[i];
        args = args || [];
        // once stuff
        var onceListeners = this._onceEvents && this._onceEvents[eventName];

        while (listener) {
            var isOnce = onceListeners && onceListeners[listener];
            if (isOnce) {
                // remove listener
                // remove before trigger to prevent recursion
                this.off(eventName, listener);
                // unset once flag
                delete onceListeners[listener];
            }
            // trigger listener
            listener.apply(this, args);
            // get next listener
            i += isOnce ? 0 : 1;
            listener = listeners[i];
        }

        return this;
    };

    return EvEmitter;

}));

/*!
 * imagesLoaded v4.1.1
 * JavaScript is all like "You images are done yet or what?"
 * MIT License
 */

(function (window, factory) {
    'use strict';
    // universal module definition

    /*global define: false, module: false, require: false */

    if (typeof define == 'function' && define.amd) {
        // AMD
        define([
            'ev-emitter/ev-emitter'
        ], function (EvEmitter) {
            return factory(window, EvEmitter);
        });
    } else if (typeof module == 'object' && module.exports) {
        // CommonJS
        module.exports = factory(
            window,
            require('ev-emitter')
        );
    } else {
        // browser global
        window.imagesLoaded = factory(
            window,
            window.EvEmitter
        );
    }

})(window,

    // --------------------------  factory -------------------------- //

    function factory(window, EvEmitter) {


        var $ = window.jQuery;
        var console = window.console;

        // -------------------------- helpers -------------------------- //

        // extend objects
        function extend(a, b) {
            for (var prop in b) {
                a[prop] = b[prop];
            }
            return a;
        }

        // turn element or nodeList into an array
        function makeArray(obj) {
            var ary = [];
            if (Array.isArray(obj)) {
                // use object if already an array
                ary = obj;
            } else if (typeof obj.length == 'number') {
                // convert nodeList to array
                for (var i = 0; i < obj.length; i++) {
                    ary.push(obj[i]);
                }
            } else {
                // array of single index
                ary.push(obj);
            }
            return ary;
        }

        // -------------------------- imagesLoaded -------------------------- //

        /**
         * @param {Array, Element, NodeList, String} elem
         * @param {Object or Function} options - if function, use as callback
         * @param {Function} onAlways - callback function
         */
        function ImagesLoaded(elem, options, onAlways) {
            // coerce ImagesLoaded() without new, to be new ImagesLoaded()
            if (!(this instanceof ImagesLoaded)) {
                return new ImagesLoaded(elem, options, onAlways);
            }
            // use elem as selector string
            if (typeof elem == 'string') {
                elem = document.querySelectorAll(elem);
            }

            this.elements = makeArray(elem);
            this.options = extend({}, this.options);

            if (typeof options == 'function') {
                onAlways = options;
            } else {
                extend(this.options, options);
            }

            if (onAlways) {
                this.on('always', onAlways);
            }

            this.getImages();

            if ($) {
                // add jQuery Deferred object
                this.jqDeferred = new $.Deferred();
            }

            // HACK check async to allow time to bind listeners
            setTimeout(function () {
                this.check();
            }.bind(this));
        }

        ImagesLoaded.prototype = Object.create(EvEmitter.prototype);

        ImagesLoaded.prototype.options = {};

        ImagesLoaded.prototype.getImages = function () {
            this.images = [];

            // filter & find items if we have an item selector
            this.elements.forEach(this.addElementImages, this);
        };

        /**
         * @param {Node} element
         */
        ImagesLoaded.prototype.addElementImages = function (elem) {
            // filter siblings
            if (elem.nodeName == 'IMG') {
                this.addImage(elem);
            }
            // get background image on element
            if (this.options.background === true) {
                this.addElementBackgroundImages(elem);
            }

            // find children
            // no non-element nodes, #143
            var nodeType = elem.nodeType;
            if (!nodeType || !elementNodeTypes[nodeType]) {
                return;
            }
            var childImgs = elem.querySelectorAll('img');
            // concat childElems to filterFound array
            for (var i = 0; i < childImgs.length; i++) {
                var img = childImgs[i];
                this.addImage(img);
            }

            // get child background images
            if (typeof this.options.background == 'string') {
                var children = elem.querySelectorAll(this.options.background);
                for (i = 0; i < children.length; i++) {
                    var child = children[i];
                    this.addElementBackgroundImages(child);
                }
            }
        };

        var elementNodeTypes = {
            1: true,
            9: true,
            11: true
        };

        ImagesLoaded.prototype.addElementBackgroundImages = function (elem) {
            var style = getComputedStyle(elem);
            if (!style) {
                // Firefox returns null if in a hidden iframe https://bugzil.la/548397
                return;
            }
            // get url inside url("...")
            var reURL = /url\((['"])?(.*?)\1\)/gi;
            var matches = reURL.exec(style.backgroundImage);
            while (matches !== null) {
                var url = matches && matches[2];
                if (url) {
                    this.addBackground(url, elem);
                }
                matches = reURL.exec(style.backgroundImage);
            }
        };

        /**
         * @param {Image} img
         */
        ImagesLoaded.prototype.addImage = function (img) {
            var loadingImage = new LoadingImage(img);
            this.images.push(loadingImage);
        };

        ImagesLoaded.prototype.addBackground = function (url, elem) {
            var background = new Background(url, elem);
            this.images.push(background);
        };

        ImagesLoaded.prototype.check = function () {
            var _this = this;
            this.progressedCount = 0;
            this.hasAnyBroken = false;
            // complete if no images
            if (!this.images.length) {
                this.complete();
                return;
            }

            function onProgress(image, elem, message) {
                // HACK - Chrome triggers event before object properties have changed. #83
                setTimeout(function () {
                    _this.progress(image, elem, message);
                });
            }

            this.images.forEach(function (loadingImage) {
                loadingImage.once('progress', onProgress);
                loadingImage.check();
            });
        };

        ImagesLoaded.prototype.progress = function (image, elem, message) {
            this.progressedCount++;
            this.hasAnyBroken = this.hasAnyBroken || !image.isLoaded;
            // progress event
            this.emitEvent('progress', [this, image, elem]);
            if (this.jqDeferred && this.jqDeferred.notify) {
                this.jqDeferred.notify(this, image);
            }
            // check if completed
            if (this.progressedCount == this.images.length) {
                this.complete();
            }

            if (this.options.debug && console) {
                console.log('progress: ' + message, image, elem);
            }
        };

        ImagesLoaded.prototype.complete = function () {
            var eventName = this.hasAnyBroken ? 'fail' : 'done';
            this.isComplete = true;
            this.emitEvent(eventName, [this]);
            this.emitEvent('always', [this]);
            if (this.jqDeferred) {
                var jqMethod = this.hasAnyBroken ? 'reject' : 'resolve';
                this.jqDeferred[jqMethod](this);
            }
        };

        // --------------------------  -------------------------- //

        function LoadingImage(img) {
            this.img = img;
        }

        LoadingImage.prototype = Object.create(EvEmitter.prototype);

        LoadingImage.prototype.check = function () {
            // If complete is true and browser supports natural sizes,
            // try to check for image status manually.
            var isComplete = this.getIsImageComplete();
            if (isComplete) {
                // report based on naturalWidth
                this.confirm(this.img.naturalWidth !== 0, 'naturalWidth');
                return;
            }

            // If none of the checks above matched, simulate loading on detached element.
            this.proxyImage = new Image();
            this.proxyImage.addEventListener('load', this);
            this.proxyImage.addEventListener('error', this);
            // bind to image as well for Firefox. #191
            this.img.addEventListener('load', this);
            this.img.addEventListener('error', this);
            this.proxyImage.src = this.img.src;
        };

        LoadingImage.prototype.getIsImageComplete = function () {
            return this.img.complete && this.img.naturalWidth !== undefined;
        };

        LoadingImage.prototype.confirm = function (isLoaded, message) {
            this.isLoaded = isLoaded;
            this.emitEvent('progress', [this, this.img, message]);
        };

        // ----- events ----- //

        // trigger specified handler for event type
        LoadingImage.prototype.handleEvent = function (event) {
            var method = 'on' + event.type;
            if (this[method]) {
                this[method](event);
            }
        };

        LoadingImage.prototype.onload = function () {
            this.confirm(true, 'onload');
            this.unbindEvents();
        };

        LoadingImage.prototype.onerror = function () {
            this.confirm(false, 'onerror');
            this.unbindEvents();
        };

        LoadingImage.prototype.unbindEvents = function () {
            this.proxyImage.removeEventListener('load', this);
            this.proxyImage.removeEventListener('error', this);
            this.img.removeEventListener('load', this);
            this.img.removeEventListener('error', this);
        };

        // -------------------------- Background -------------------------- //

        function Background(url, element) {
            this.url = url;
            this.element = element;
            this.img = new Image();
        }

        // inherit LoadingImage prototype
        Background.prototype = Object.create(LoadingImage.prototype);

        Background.prototype.check = function () {
            this.img.addEventListener('load', this);
            this.img.addEventListener('error', this);
            this.img.src = this.url;
            // check if image is already complete
            var isComplete = this.getIsImageComplete();
            if (isComplete) {
                this.confirm(this.img.naturalWidth !== 0, 'naturalWidth');
                this.unbindEvents();
            }
        };

        Background.prototype.unbindEvents = function () {
            this.img.removeEventListener('load', this);
            this.img.removeEventListener('error', this);
        };

        Background.prototype.confirm = function (isLoaded, message) {
            this.isLoaded = isLoaded;
            this.emitEvent('progress', [this, this.element, message]);
        };

        // -------------------------- jQuery -------------------------- //

        ImagesLoaded.makeJQueryPlugin = function (jQuery) {
            jQuery = jQuery || window.jQuery;
            if (!jQuery) {
                return;
            }
            // set local variable
            $ = jQuery;
            // $().imagesLoaded()
            $.fn.imagesLoaded = function (options, callback) {
                var instance = new ImagesLoaded(this, options, callback);
                return instance.jqDeferred.promise($(this));
            };
        };
        // try making plugin
        ImagesLoaded.makeJQueryPlugin();

        // --------------------------  -------------------------- //

        return ImagesLoaded;

    });

/**
 * author Christopher Blum
 *    - based on the idea of Remy Sharp, http://remysharp.com/2009/01/26/element-in-view-event-plugin/
 *    - forked from http://github.com/zuk/jquery.inview/
 */
! function (a) {
    "function" == typeof define && define.amd ? define(["jquery"], a) : "object" == typeof exports ? module.exports = a(require("jquery")) : a(jQuery)
}(function (a) {
    function i() {
        var b, c, d = {
            height: f.innerHeight,
            width: f.innerWidth
        };
        return d.height || (b = e.compatMode, (b || !a.support.boxModel) && (c = "CSS1Compat" === b ? g : e.body, d = {
            height: c.clientHeight,
            width: c.clientWidth
        })), d
    }

    function j() {
        return {
            top: f.pageYOffset || g.scrollTop || e.body.scrollTop,
            left: f.pageXOffset || g.scrollLeft || e.body.scrollLeft
        }
    }

    function k() {
        if (b.length) {
            var e = 0,
                f = a.map(b, function (a) {
                    var b = a.data.selector,
                        c = a.$element;
                    return b ? c.find(b) : c
                });
            for (c = c || i(), d = d || j(); e < b.length; e++)
                if (a.contains(g, f[e][0])) {
                    var h = a(f[e]),
                        k = {
                            height: h[0].offsetHeight,
                            width: h[0].offsetWidth
                        },
                        l = h.offset(),
                        m = h.data("inview");
                    if (!d || !c) return;
                    l.top + k.height > d.top && l.top < d.top + c.height && l.left + k.width > d.left && l.left < d.left + c.width ? m || h.data("inview", !0).trigger("inview", [!0]) : m && h.data("inview", !1).trigger("inview", [!1])
                }
        }
    }
    var c, d, h, b = [],
        e = document,
        f = window,
        g = e.documentElement;
    a.event.special.inview = {
        add: function (c) {
            b.push({
                data: c,
                $element: a(this),
                element: this
            }), !h && b.length && (h = setInterval(k, 250))
        },
        remove: function (a) {
            for (var c = 0; c < b.length; c++) {
                var d = b[c];
                if (d.element === this && d.data.guid === a.guid) {
                    b.splice(c, 1);
                    break
                }
            }
            b.length || (clearInterval(h), h = null)
        }
    }, a(f).on("scroll resize scrollstop", function () {
        c = d = null
    }), !g.addEventListener && g.attachEvent && g.attachEvent("onfocusin", function () {
        d = null
    })
});

/*!
 * JavaScript Custom Forms
 *
 * Copyright 2014-2015 PSD2HTML - http://psd2html.com/jcf
 * Released under the MIT license (LICENSE.txt)
 *
 * Version: 1.2.3
 */
! function (e, t) {
    "use strict";
    "function" == typeof define && define.amd ? define(["jquery"], t) : "object" == typeof exports ? module.exports = t(require("jquery")) : e.jcf = t(jQuery)
}(this, function (e) {
    "use strict";
    var t = "1.2.3",
        n = [],
        o = {
            optionsKey: "jcf",
            dataKey: "jcf-instance",
            rtlClass: "jcf-rtl",
            focusClass: "jcf-focus",
            pressedClass: "jcf-pressed",
            disabledClass: "jcf-disabled",
            hiddenClass: "jcf-hidden",
            resetAppearanceClass: "jcf-reset-appearance",
            unselectableClass: "jcf-unselectable"
        },
        a = "ontouchstart" in window || window.DocumentTouch && document instanceof window.DocumentTouch,
        i = /Windows Phone/.test(navigator.userAgent);
    o.isMobileDevice = !(!a && !i);
    var r = function () {
        var t = e("<style>").appendTo("head"),
            n = t.prop("sheet") || t.prop("styleSheet"),
            a = function (e, t, o) {
                o = o || 0, n.insertRule ? n.insertRule(e + "{" + t + "}", o) : n.addRule(e, t, o)
            };
        a("." + o.hiddenClass, "position:absolute !important;left:-9999px !important;height:1px !important;width:1px !important;margin:0 !important;border-width:0 !important;-webkit-appearance:none;-moz-appearance:none;appearance:none"), a("." + o.rtlClass + " ." + o.hiddenClass, "right:-9999px !important; left: auto !important"), a("." + o.unselectableClass, "-webkit-user-select: none; -moz-user-select: none; -ms-user-select: none; user-select: none; -webkit-tap-highlight-color: rgba(0,0,0,0);"), a("." + o.resetAppearanceClass, "background: none; border: none; -webkit-appearance: none; appearance: none; opacity: 0; filter: alpha(opacity=0);");
        var i = e("html"),
            r = e("body");
        "rtl" !== i.css("direction") && "rtl" !== r.css("direction") || i.addClass(o.rtlClass), i.on("reset", function () {
            setTimeout(function () {
                c.refreshAll()
            }, 0)
        }), o.styleSheetCreated = !0
    };
    ! function () {
        var t, n = navigator.pointerEnabled || navigator.msPointerEnabled,
            o = "ontouchstart" in window || window.DocumentTouch && document instanceof window.DocumentTouch,
            a = {},
            i = "jcf-";
        t = n ? {
            pointerover: navigator.pointerEnabled ? "pointerover" : "MSPointerOver",
            pointerdown: navigator.pointerEnabled ? "pointerdown" : "MSPointerDown",
            pointermove: navigator.pointerEnabled ? "pointermove" : "MSPointerMove",
            pointerup: navigator.pointerEnabled ? "pointerup" : "MSPointerUp"
        } : {
            pointerover: "mouseover",
            pointerdown: "mousedown" + (o ? " touchstart" : ""),
            pointermove: "mousemove" + (o ? " touchmove" : ""),
            pointerup: "mouseup" + (o ? " touchend" : "")
        }, e.each(t, function (t, n) {
            e.each(n.split(" "), function (e, n) {
                a[n] = t
            })
        }), e.each(t, function (t, n) {
            n = n.split(" "), e.event.special[i + t] = {
                setup: function () {
                    var t = this;
                    e.each(n, function (e, n) {
                        t.addEventListener ? t.addEventListener(n, c, !1) : t["on" + n] = c
                    })
                },
                teardown: function () {
                    var t = this;
                    e.each(n, function (e, n) {
                        t.addEventListener ? t.removeEventListener(n, c, !1) : t["on" + n] = null
                    })
                }
            }
        });
        var r = null,
            s = function (e) {
                var t = Math.abs(e.pageX - r.x),
                    n = Math.abs(e.pageY - r.y),
                    o = 25;
                return o >= t && o >= n ? !0 : void 0
            },
            c = function (t) {
                var n = t || window.event,
                    o = null,
                    c = a[n.type];
                if (t = e.event.fix(n), t.type = i + c, n.pointerType) switch (n.pointerType) {
                    case 2:
                        t.pointerType = "touch";
                        break;
                    case 3:
                        t.pointerType = "pen";
                        break;
                    case 4:
                        t.pointerType = "mouse";
                        break;
                    default:
                        t.pointerType = n.pointerType
                } else t.pointerType = n.type.substr(0, 5);
                return t.pageX || t.pageY || (o = n.changedTouches ? n.changedTouches[0] : n, t.pageX = o.pageX, t.pageY = o.pageY), "touchend" === n.type && (r = {
                    x: t.pageX,
                    y: t.pageY
                }), "mouse" === t.pointerType && r && s(t) ? void 0 : (e.event.dispatch || e.event.handle).call(this, t)
            }
    }(),
    function () {
        var t = ("onwheel" in document || document.documentMode >= 9 ? "wheel" : "mousewheel DOMMouseScroll").split(" "),
            n = "jcf-mousewheel";
        e.event.special[n] = {
            setup: function () {
                var n = this;
                e.each(t, function (e, t) {
                    n.addEventListener ? n.addEventListener(t, o, !1) : n["on" + t] = o
                })
            },
            teardown: function () {
                var n = this;
                e.each(t, function (e, t) {
                    n.addEventListener ? n.removeEventListener(t, o, !1) : n["on" + t] = null
                })
            }
        };
        var o = function (t) {
            var o = t || window.event;
            if (t = e.event.fix(o), t.type = n, "detail" in o && (t.deltaY = -o.detail), "wheelDelta" in o && (t.deltaY = -o.wheelDelta), "wheelDeltaY" in o && (t.deltaY = -o.wheelDeltaY), "wheelDeltaX" in o && (t.deltaX = -o.wheelDeltaX), "deltaY" in o && (t.deltaY = o.deltaY), "deltaX" in o && (t.deltaX = o.deltaX), t.delta = t.deltaY || t.deltaX, 1 === o.deltaMode) {
                var a = 16;
                t.delta *= a, t.deltaY *= a, t.deltaX *= a
            }
            return (e.event.dispatch || e.event.handle).call(this, t)
        }
    }();
    var s = {
            fireNativeEvent: function (t, n) {
                e(t).each(function () {
                    var e, t = this;
                    t.dispatchEvent ? (e = document.createEvent("HTMLEvents"), e.initEvent(n, !0, !0), t.dispatchEvent(e)) : document.createEventObject && (e = document.createEventObject(), e.target = t, t.fireEvent("on" + n, e))
                })
            },
            bindHandlers: function () {
                var t = this;
                e.each(t, function (n, o) {
                    0 === n.indexOf("on") && e.isFunction(o) && (t[n] = function () {
                        return o.apply(t, arguments)
                    })
                })
            }
        },
        c = {
            version: t,
            modules: {},
            getOptions: function () {
                return e.extend({}, o)
            },
            setOptions: function (t, n) {
                arguments.length > 1 ? this.modules[t] && e.extend(this.modules[t].prototype.options, n) : e.extend(o, t)
            },
            addModule: function (t) {
                e.isFunction(t) && (t = t(e, window));
                var a = function (t) {
                        t.element.data(o.dataKey) || t.element.data(o.dataKey, this), n.push(this), this.options = e.extend({}, o, this.options, i(t.element), t), this.bindHandlers(), this.init.apply(this, arguments)
                    },
                    i = function (t) {
                        var n = t.data(o.optionsKey),
                            a = t.attr(o.optionsKey);
                        if (n) return n;
                        if (a) try {
                            return e.parseJSON(a)
                        } catch (i) {}
                    };
                a.prototype = t, e.extend(t, s), t.plugins && e.each(t.plugins, function (t, n) {
                    e.extend(n.prototype, s)
                });
                var r = a.prototype.destroy;
                a.prototype.destroy = function () {
                    this.options.element.removeData(this.options.dataKey);
                    for (var e = n.length - 1; e >= 0; e--)
                        if (n[e] === this) {
                            n.splice(e, 1);
                            break
                        }
                    r && r.apply(this, arguments)
                }, this.modules[t.name] = a
            },
            getInstance: function (t) {
                return e(t).data(o.dataKey)
            },
            replace: function (t, n, a) {
                var i, s = this;
                return o.styleSheetCreated || r(), e(t).each(function () {
                    var t, r = e(this);
                    i = r.data(o.dataKey), i ? i.refresh() : (n || e.each(s.modules, function (e, t) {
                        return t.prototype.matchElement.call(t.prototype, r) ? (n = e, !1) : void 0
                    }), n && (t = e.extend({
                        element: r
                    }, a), i = new s.modules[n](t)))
                }), i
            },
            refresh: function (t) {
                e(t).each(function () {
                    var t = e(this).data(o.dataKey);
                    t && t.refresh()
                })
            },
            destroy: function (t) {
                e(t).each(function () {
                    var t = e(this).data(o.dataKey);
                    t && t.destroy()
                })
            },
            replaceAll: function (t) {
                var n = this;
                e.each(this.modules, function (o, a) {
                    e(a.prototype.selector, t).each(function () {
                        this.className.indexOf("jcf-ignore") < 0 && n.replace(this, o)
                    })
                })
            },
            refreshAll: function (t) {
                if (t) e.each(this.modules, function (n, a) {
                    e(a.prototype.selector, t).each(function () {
                        var t = e(this).data(o.dataKey);
                        t && t.refresh()
                    })
                });
                else
                    for (var a = n.length - 1; a >= 0; a--) n[a].refresh()
            },
            destroyAll: function (t) {
                if (t) e.each(this.modules, function (n, a) {
                    e(a.prototype.selector, t).each(function (t, n) {
                        var a = e(n).data(o.dataKey);
                        a && a.destroy()
                    })
                });
                else
                    for (; n.length;) n[0].destroy()
            }
        };
    return "function" == typeof define && define.amd && (window.jcf = c), c
});

/*!
 * JavaScript Custom Forms : Select Module
 *
 * Copyright 2014-2015 PSD2HTML - http://psd2html.com/jcf
 * Released under the MIT license (LICENSE.txt)
 *
 * Version: 1.2.3
 */
! function (e) {
    e.addModule(function (t, s) {
        "use strict";

        function i(e) {
            this.options = t.extend({
                wrapNative: !0,
                wrapNativeOnMobile: !0,
                fakeDropInBody: !0,
                useCustomScroll: !0,
                flipDropToFit: !0,
                maxVisibleItems: 10,
                fakeAreaStructure: '<span class="jcf-select"><span class="jcf-select-text"></span><span class="jcf-select-opener"></span></span>',
                fakeDropStructure: '<div class="jcf-select-drop"><div class="jcf-select-drop-content"></div></div>',
                optionClassPrefix: "jcf-option-",
                selectClassPrefix: "jcf-select-",
                dropContentSelector: ".jcf-select-drop-content",
                selectTextSelector: ".jcf-select-text",
                dropActiveClass: "jcf-drop-active",
                flipDropClass: "jcf-drop-flipped"
            }, e), this.init()
        }

        function o(e) {
            this.options = t.extend({
                wrapNative: !0,
                useCustomScroll: !0,
                fakeStructure: '<span class="jcf-list-box"><span class="jcf-list-wrapper"></span></span>',
                selectClassPrefix: "jcf-select-",
                listHolder: ".jcf-list-wrapper"
            }, e), this.init()
        }

        function n(e) {
            this.options = t.extend({
                holder: null,
                maxVisibleItems: 10,
                selectOnClick: !0,
                useHoverClass: !1,
                useCustomScroll: !1,
                handleResize: !0,
                multipleSelectWithoutKey: !1,
                alwaysPreventMouseWheel: !1,
                indexAttribute: "data-index",
                cloneClassPrefix: "jcf-option-",
                containerStructure: '<span class="jcf-list"><span class="jcf-list-content"></span></span>',
                containerSelector: ".jcf-list-content",
                captionClass: "jcf-optgroup-caption",
                disabledClass: "jcf-disabled",
                optionClass: "jcf-option",
                groupClass: "jcf-optgroup",
                hoverClass: "jcf-hover",
                selectedClass: "jcf-selected",
                scrollClass: "jcf-scroll-active"
            }, e), this.init()
        }
        var l = {
            name: "Select",
            selector: "select",
            options: {
                element: null,
                multipleCompactStyle: !1
            },
            plugins: {
                ListBox: o,
                ComboBox: i,
                SelectList: n
            },
            matchElement: function (e) {
                return e.is("select")
            },
            init: function () {
                this.element = t(this.options.element), this.createInstance()
            },
            isListBox: function () {
                return this.element.is("[size]:not([jcf-size]), [multiple]")
            },
            createInstance: function () {
                this.instance && this.instance.destroy(), this.isListBox() && !this.options.multipleCompactStyle ? this.instance = new o(this.options) : this.instance = new i(this.options)
            },
            refresh: function () {
                var e = this.isListBox() && this.instance instanceof i || !this.isListBox() && this.instance instanceof o;
                e ? this.createInstance() : this.instance.refresh()
            },
            destroy: function () {
                this.instance.destroy()
            }
        };
        t.extend(i.prototype, {
            init: function () {
                this.initStructure(), this.bindHandlers(), this.attachEvents(), this.refresh()
            },
            initStructure: function () {
                this.win = t(s), this.doc = t(document), this.realElement = t(this.options.element), this.fakeElement = t(this.options.fakeAreaStructure).insertAfter(this.realElement), this.selectTextContainer = this.fakeElement.find(this.options.selectTextSelector), this.selectText = t("<span></span>").appendTo(this.selectTextContainer), h(this.fakeElement), this.fakeElement.addClass(r(this.realElement.prop("className"), this.options.selectClassPrefix)), this.realElement.prop("multiple") && this.fakeElement.addClass("jcf-compact-multiple"), this.options.isMobileDevice && this.options.wrapNativeOnMobile && !this.options.wrapNative && (this.options.wrapNative = !0), this.options.wrapNative ? this.realElement.prependTo(this.fakeElement).css({
                    position: "absolute",
                    height: "100%",
                    width: "100%"
                }).addClass(this.options.resetAppearanceClass) : (this.realElement.addClass(this.options.hiddenClass), this.fakeElement.attr("title", this.realElement.attr("title")), this.fakeDropTarget = this.options.fakeDropInBody ? t("body") : this.fakeElement)
            },
            attachEvents: function () {
                var e = this;
                this.delayedRefresh = function () {
                    setTimeout(function () {
                        e.refresh(), e.list && (e.list.refresh(), e.list.scrollToActiveOption())
                    }, 1)
                }, this.options.wrapNative ? this.realElement.on({
                    focus: this.onFocus,
                    change: this.onChange,
                    click: this.onChange,
                    keydown: this.delayedRefresh
                }) : (this.realElement.on({
                    focus: this.onFocus,
                    change: this.onChange,
                    keydown: this.onKeyDown
                }), this.fakeElement.on({
                    "jcf-pointerdown": this.onSelectAreaPress
                }))
            },
            onKeyDown: function (e) {
                13 === e.which ? this.toggleDropdown() : this.dropActive && this.delayedRefresh()
            },
            onChange: function () {
                this.refresh()
            },
            onFocus: function () {
                this.pressedFlag && this.focusedFlag || (this.fakeElement.addClass(this.options.focusClass), this.realElement.on("blur", this.onBlur), this.toggleListMode(!0), this.focusedFlag = !0)
            },
            onBlur: function () {
                this.pressedFlag || (this.fakeElement.removeClass(this.options.focusClass), this.realElement.off("blur", this.onBlur), this.toggleListMode(!1), this.focusedFlag = !1)
            },
            onResize: function () {
                this.dropActive && this.hideDropdown()
            },
            onSelectDropPress: function () {
                this.pressedFlag = !0
            },
            onSelectDropRelease: function (e, t) {
                this.pressedFlag = !1, "mouse" === t.pointerType && this.realElement.focus()
            },
            onSelectAreaPress: function (e) {
                var s = !this.options.fakeDropInBody && t(e.target).closest(this.dropdown).length;
                s || e.button > 1 || this.realElement.is(":disabled") || (this.selectOpenedByEvent = e.pointerType, this.toggleDropdown(), this.focusedFlag || ("mouse" === e.pointerType ? this.realElement.focus() : this.onFocus(e)), this.pressedFlag = !0, this.fakeElement.addClass(this.options.pressedClass), this.doc.on("jcf-pointerup", this.onSelectAreaRelease))
            },
            onSelectAreaRelease: function (e) {
                this.focusedFlag && "mouse" === e.pointerType && this.realElement.focus(), this.pressedFlag = !1, this.fakeElement.removeClass(this.options.pressedClass), this.doc.off("jcf-pointerup", this.onSelectAreaRelease)
            },
            onOutsideClick: function (e) {
                var s = t(e.target),
                    i = s.closest(this.fakeElement).length || s.closest(this.dropdown).length;
                i || this.hideDropdown()
            },
            onSelect: function () {
                this.refresh(), this.realElement.prop("multiple") ? this.repositionDropdown() : this.hideDropdown(), this.fireNativeEvent(this.realElement, "change")
            },
            toggleListMode: function (e) {
                this.options.wrapNative || (e ? this.realElement.attr({
                    size: 4,
                    "jcf-size": ""
                }) : this.options.wrapNative || this.realElement.removeAttr("size jcf-size"))
            },
            createDropdown: function () {
                this.dropdown && (this.list.destroy(), this.dropdown.remove()), this.dropdown = t(this.options.fakeDropStructure).appendTo(this.fakeDropTarget), this.dropdown.addClass(r(this.realElement.prop("className"), this.options.selectClassPrefix)), h(this.dropdown), this.realElement.prop("multiple") && this.dropdown.addClass("jcf-compact-multiple"), this.options.fakeDropInBody && this.dropdown.css({
                    position: "absolute",
                    top: -9999
                }), this.list = new n({
                    useHoverClass: !0,
                    handleResize: !1,
                    alwaysPreventMouseWheel: !0,
                    maxVisibleItems: this.options.maxVisibleItems,
                    useCustomScroll: this.options.useCustomScroll,
                    holder: this.dropdown.find(this.options.dropContentSelector),
                    multipleSelectWithoutKey: this.realElement.prop("multiple"),
                    element: this.realElement
                }), t(this.list).on({
                    select: this.onSelect,
                    press: this.onSelectDropPress,
                    release: this.onSelectDropRelease
                })
            },
            repositionDropdown: function () {
                var e, t, s, i = this.fakeElement.offset(),
                    o = this.fakeElement[0].getBoundingClientRect(),
                    n = o.width || o.right - o.left,
                    l = this.fakeElement.outerHeight(),
                    r = this.dropdown.css("width", n).outerHeight(),
                    h = this.win.scrollTop(),
                    a = this.win.height(),
                    c = !1;
                i.top + l + r > h + a && i.top - r > h && (c = !0), this.options.fakeDropInBody && (s = "static" !== this.fakeDropTarget.css("position") ? this.fakeDropTarget.offset().top : 0, this.options.flipDropToFit && c ? (t = i.left, e = i.top - r - s) : (t = i.left, e = i.top + l - s), this.dropdown.css({
                    width: n,
                    left: t,
                    top: e
                })), this.dropdown.add(this.fakeElement).toggleClass(this.options.flipDropClass, this.options.flipDropToFit && c)
            },
            showDropdown: function () {
                this.realElement.prop("options").length && (this.dropdown || this.createDropdown(), this.dropActive = !0, this.dropdown.appendTo(this.fakeDropTarget), this.fakeElement.addClass(this.options.dropActiveClass), this.refreshSelectedText(), this.repositionDropdown(), this.list.setScrollTop(this.savedScrollTop), this.list.refresh(), this.win.on("resize", this.onResize), this.doc.on("jcf-pointerdown", this.onOutsideClick))
            },
            hideDropdown: function () {
                this.dropdown && (this.savedScrollTop = this.list.getScrollTop(), this.fakeElement.removeClass(this.options.dropActiveClass + " " + this.options.flipDropClass), this.dropdown.removeClass(this.options.flipDropClass).detach(), this.doc.off("jcf-pointerdown", this.onOutsideClick), this.win.off("resize", this.onResize), this.dropActive = !1, "touch" === this.selectOpenedByEvent && this.onBlur())
            },
            toggleDropdown: function () {
                this.dropActive ? this.hideDropdown() : this.showDropdown()
            },
            refreshSelectedText: function () {
                var e, s = this.realElement.prop("selectedIndex"),
                    i = this.realElement.prop("options")[s],
                    o = i ? i.getAttribute("data-image") : null,
                    n = "",
                    l = this;
                this.realElement.prop("multiple") ? (t.each(this.realElement.prop("options"), function (e, t) {
                    t.selected && (n += (n ? ", " : "") + t.innerHTML)
                }), n || (n = l.realElement.attr("placeholder") || ""), this.selectText.removeAttr("class").html(n)) : i ? this.currentSelectedText === i.innerHTML && this.currentSelectedImage === o || (e = r(i.className, this.options.optionClassPrefix), this.selectText.attr("class", e).html(i.innerHTML), o ? (this.selectImage || (this.selectImage = t("<img>").prependTo(this.selectTextContainer).hide()), this.selectImage.attr("src", o).show()) : this.selectImage && this.selectImage.hide(), this.currentSelectedText = i.innerHTML, this.currentSelectedImage = o) : (this.selectImage && this.selectImage.hide(), this.selectText.removeAttr("class").empty())
            },
            refresh: function () {
                "none" === this.realElement.prop("style").display ? this.fakeElement.hide() : this.fakeElement.show(), this.refreshSelectedText(), this.fakeElement.toggleClass(this.options.disabledClass, this.realElement.is(":disabled"))
            },
            destroy: function () {
                this.options.wrapNative ? this.realElement.insertBefore(this.fakeElement).css({
                    position: "",
                    height: "",
                    width: ""
                }).removeClass(this.options.resetAppearanceClass) : (this.realElement.removeClass(this.options.hiddenClass), this.realElement.is("[jcf-size]") && this.realElement.removeAttr("size jcf-size")), this.fakeElement.remove(), this.doc.off("jcf-pointerup", this.onSelectAreaRelease), this.realElement.off({
                    focus: this.onFocus
                })
            }
        }), t.extend(o.prototype, {
            init: function () {
                this.bindHandlers(), this.initStructure(), this.attachEvents()
            },
            initStructure: function () {
                this.realElement = t(this.options.element), this.fakeElement = t(this.options.fakeStructure).insertAfter(this.realElement), this.listHolder = this.fakeElement.find(this.options.listHolder), h(this.fakeElement), this.fakeElement.addClass(r(this.realElement.prop("className"), this.options.selectClassPrefix)), this.realElement.addClass(this.options.hiddenClass), this.list = new n({
                    useCustomScroll: this.options.useCustomScroll,
                    holder: this.listHolder,
                    selectOnClick: !1,
                    element: this.realElement
                })
            },
            attachEvents: function () {
                var e = this;
                this.delayedRefresh = function (t) {
                    t && (16 === t.which || t.ctrlKey || t.metaKey || t.altKey) || (clearTimeout(e.refreshTimer), e.refreshTimer = setTimeout(function () {
                        e.refresh(), e.list.scrollToActiveOption()
                    }, 1))
                }, this.realElement.on({
                    focus: this.onFocus,
                    click: this.delayedRefresh,
                    keydown: this.delayedRefresh
                }), t(this.list).on({
                    select: this.onSelect,
                    press: this.onFakeOptionsPress,
                    release: this.onFakeOptionsRelease
                })
            },
            onFakeOptionsPress: function (e, t) {
                this.pressedFlag = !0, "mouse" === t.pointerType && this.realElement.focus()
            },
            onFakeOptionsRelease: function (e, t) {
                this.pressedFlag = !1, "mouse" === t.pointerType && this.realElement.focus()
            },
            onSelect: function () {
                this.fireNativeEvent(this.realElement, "change"), this.fireNativeEvent(this.realElement, "click")
            },
            onFocus: function () {
                this.pressedFlag && this.focusedFlag || (this.fakeElement.addClass(this.options.focusClass), this.realElement.on("blur", this.onBlur), this.focusedFlag = !0)
            },
            onBlur: function () {
                this.pressedFlag || (this.fakeElement.removeClass(this.options.focusClass), this.realElement.off("blur", this.onBlur), this.focusedFlag = !1)
            },
            refresh: function () {
                this.fakeElement.toggleClass(this.options.disabledClass, this.realElement.is(":disabled")), this.list.refresh()
            },
            destroy: function () {
                this.list.destroy(), this.realElement.insertBefore(this.fakeElement).removeClass(this.options.hiddenClass), this.fakeElement.remove()
            }
        }), t.extend(n.prototype, {
            init: function () {
                this.initStructure(), this.refreshSelectedClass(), this.attachEvents()
            },
            initStructure: function () {
                this.element = t(this.options.element), this.indexSelector = "[" + this.options.indexAttribute + "]", this.container = t(this.options.containerStructure).appendTo(this.options.holder), this.listHolder = this.container.find(this.options.containerSelector), this.lastClickedIndex = this.element.prop("selectedIndex"), this.rebuildList(), this.element.prop("multiple") && (this.previousSelection = this.getSelectedOptionsIndexes())
            },
            attachEvents: function () {
                this.bindHandlers(), this.listHolder.on("jcf-pointerdown", this.indexSelector, this.onItemPress), this.listHolder.on("jcf-pointerdown", this.onPress), this.options.useHoverClass && this.listHolder.on("jcf-pointerover", this.indexSelector, this.onHoverItem)
            },
            onPress: function (e) {
                t(this).trigger("press", e), this.listHolder.on("jcf-pointerup", this.onRelease)
            },
            onRelease: function (e) {
                t(this).trigger("release", e), this.listHolder.off("jcf-pointerup", this.onRelease)
            },
            onHoverItem: function (e) {
                var t = parseFloat(e.currentTarget.getAttribute(this.options.indexAttribute));
                this.fakeOptions.removeClass(this.options.hoverClass).eq(t).addClass(this.options.hoverClass)
            },
            onItemPress: function (e) {
                "touch" === e.pointerType || this.options.selectOnClick ? (this.tmpListOffsetTop = this.list.offset().top, this.listHolder.on("jcf-pointerup", this.indexSelector, this.onItemRelease)) : this.onSelectItem(e)
            },
            onItemRelease: function (e) {
                this.listHolder.off("jcf-pointerup", this.indexSelector, this.onItemRelease), this.tmpListOffsetTop === this.list.offset().top && this.listHolder.on("click", this.indexSelector, {
                    savedPointerType: e.pointerType
                }, this.onSelectItem), delete this.tmpListOffsetTop
            },
            onSelectItem: function (e) {
                var s, i = parseFloat(e.currentTarget.getAttribute(this.options.indexAttribute)),
                    o = e.data && e.data.savedPointerType || e.pointerType || "mouse";
                this.listHolder.off("click", this.indexSelector, this.onSelectItem), e.button > 1 || this.realOptions[i].disabled || (this.element.prop("multiple") ? e.metaKey || e.ctrlKey || "touch" === o || this.options.multipleSelectWithoutKey ? this.realOptions[i].selected = !this.realOptions[i].selected : e.shiftKey ? (s = [this.lastClickedIndex, i].sort(function (e, t) {
                    return e - t
                }), this.realOptions.each(function (e, t) {
                    t.selected = e >= s[0] && e <= s[1]
                })) : this.element.prop("selectedIndex", i) : this.element.prop("selectedIndex", i), e.shiftKey || (this.lastClickedIndex = i), this.refreshSelectedClass(), "mouse" === o && this.scrollToActiveOption(), t(this).trigger("select"))
            },
            rebuildList: function () {
                var s = this,
                    i = this.element[0];
                this.storedSelectHTML = i.innerHTML, this.optionIndex = 0, this.list = t(this.createOptionsList(i)), this.listHolder.empty().append(this.list), this.realOptions = this.element.find("option"), this.fakeOptions = this.list.find(this.indexSelector), this.fakeListItems = this.list.find("." + this.options.captionClass + "," + this.indexSelector), delete this.optionIndex;
                var o = this.options.maxVisibleItems,
                    n = this.element.prop("size");
                n > 1 && !this.element.is("[jcf-size]") && (o = n);
                var l = this.fakeOptions.length > o;
                return this.container.toggleClass(this.options.scrollClass, l), l && (this.listHolder.css({
                    maxHeight: this.getOverflowHeight(o),
                    overflow: "auto"
                }), this.options.useCustomScroll && e.modules.Scrollable) ? void e.replace(this.listHolder, "Scrollable", {
                    handleResize: this.options.handleResize,
                    alwaysPreventMouseWheel: this.options.alwaysPreventMouseWheel
                }) : void(this.options.alwaysPreventMouseWheel && (this.preventWheelHandler = function (e) {
                    var t = s.listHolder.scrollTop(),
                        i = s.listHolder.prop("scrollHeight") - s.listHolder.innerHeight();
                    (0 >= t && e.deltaY < 0 || t >= i && e.deltaY > 0) && e.preventDefault()
                }, this.listHolder.on("jcf-mousewheel", this.preventWheelHandler)))
            },
            refreshSelectedClass: function () {
                var e, t = this,
                    s = this.element.prop("multiple"),
                    i = this.element.prop("selectedIndex");
                s ? this.realOptions.each(function (e, s) {
                    t.fakeOptions.eq(e).toggleClass(t.options.selectedClass, !!s.selected)
                }) : (this.fakeOptions.removeClass(this.options.selectedClass + " " + this.options.hoverClass), e = this.fakeOptions.eq(i).addClass(this.options.selectedClass), this.options.useHoverClass && e.addClass(this.options.hoverClass))
            },
            scrollToActiveOption: function () {
                var e = this.getActiveOptionOffset();
                "number" == typeof e && this.listHolder.prop("scrollTop", e)
            },
            getSelectedOptionsIndexes: function () {
                var e = [];
                return this.realOptions.each(function (t, s) {
                    s.selected && e.push(t)
                }), e
            },
            getChangedSelectedIndex: function () {
                var e = this.element.prop("selectedIndex"),
                    s = this,
                    i = !1,
                    o = null;
                return this.element.prop("multiple") ? (this.currentSelection = this.getSelectedOptionsIndexes(), t.each(this.currentSelection, function (e, t) {
                    !i && s.previousSelection.indexOf(t) < 0 && (0 === e && (i = !0), o = t)
                }), this.previousSelection = this.currentSelection, o) : e
            },
            getActiveOptionOffset: function () {
                var e = this.getChangedSelectedIndex();
                if (null !== e) {
                    var t = this.listHolder.height(),
                        s = this.listHolder.prop("scrollTop"),
                        i = this.fakeOptions.eq(e),
                        o = i.offset().top - this.list.offset().top,
                        n = i.innerHeight();
                    return o + n >= s + t ? o - t + n : s > o ? o : void 0
                }
            },
            getOverflowHeight: function (e) {
                var t = this.fakeListItems.eq(e - 1),
                    s = this.list.offset().top,
                    i = t.offset().top,
                    o = t.innerHeight();
                return i + o - s
            },
            getScrollTop: function () {
                return this.listHolder.scrollTop()
            },
            setScrollTop: function (e) {
                this.listHolder.scrollTop(e)
            },
            createOption: function (e) {
                var t = document.createElement("span");
                t.className = this.options.optionClass, t.innerHTML = e.innerHTML, t.setAttribute(this.options.indexAttribute, this.optionIndex++);
                var s, i = e.getAttribute("data-image");
                return i && (s = document.createElement("img"), s.src = i, t.insertBefore(s, t.childNodes[0])), e.disabled && (t.className += " " + this.options.disabledClass), e.className && (t.className += " " + r(e.className, this.options.cloneClassPrefix)), t
            },
            createOptGroup: function (e) {
                var t, s, i = document.createElement("span"),
                    o = e.getAttribute("label");
                return t = document.createElement("span"), t.className = this.options.captionClass, t.innerHTML = o, i.appendChild(t), e.children.length && (s = this.createOptionsList(e), i.appendChild(s)), i.className = this.options.groupClass, i
            },
            createOptionContainer: function () {
                var e = document.createElement("li");
                return e
            },
            createOptionsList: function (e) {
                var s = this,
                    i = document.createElement("ul");
                return t.each(e.children, function (e, t) {
                    var o, n = s.createOptionContainer(t);
                    switch (t.tagName.toLowerCase()) {
                        case "option":
                            o = s.createOption(t);
                            break;
                        case "optgroup":
                            o = s.createOptGroup(t)
                    }
                    i.appendChild(n).appendChild(o)
                }), i
            },
            refresh: function () {
                this.storedSelectHTML !== this.element.prop("innerHTML") && this.rebuildList();
                var t = e.getInstance(this.listHolder);
                t && t.refresh(), this.refreshSelectedClass()
            },
            destroy: function () {
                this.listHolder.off("jcf-mousewheel", this.preventWheelHandler), this.listHolder.off("jcf-pointerdown", this.indexSelector, this.onSelectItem), this.listHolder.off("jcf-pointerover", this.indexSelector, this.onHoverItem), this.listHolder.off("jcf-pointerdown", this.onPress)
            }
        });
        var r = function (e, t) {
                return e ? e.replace(/[\s]*([\S]+)+[\s]*/gi, t + "$1 ") : ""
            },
            h = function () {
                function t(e) {
                    e.preventDefault()
                }
                var s = e.getOptions().unselectableClass;
                return function (e) {
                    e.addClass(s).on("selectstart", t)
                }
            }();
        return l
    })
}(jcf);

/**
 * jQuery plugin paroller.js v1.0
 * https://github.com/tgomilar/paroller.js
 * preview: https://tgomilar.github.io/paroller/
 **/

(function ($) {
    'use strict';

    var elem = $('[data-paroller-factor]');
    var setDirection = {
        bgVertical: function (elem, bgOffset) {
            return elem.css({
                'background-position': 'center ' + -bgOffset + 'px'
            });
        },
        bgHorizontal: function (elem, bgOffset) {
            return elem.css({
                'background-position': -bgOffset + 'px' + ' center'
            });
        },
        vertical: function (elem, elemOffset) {
            return elem.css({
                '-webkit-transform': 'translateY(' + elemOffset + 'px)',
                '-moz-transform': 'translateY(' + elemOffset + 'px)',
                'transform': 'translateY(' + elemOffset + 'px)'
            });
        },
        horizontal: function (elem, elemOffset) {
            return elem.css({
                '-webkit-transform': 'translateX(' + elemOffset + 'px)',
                '-moz-transform': 'translateX(' + elemOffset + 'px)',
                'transform': 'translateX(' + elemOffset + 'px)'
            });
        }
    };

    $.fn.paroller = function (options) {
        var windowHeight = $(window).height();
        var documentHeight = $(document).height();

        // default options
        var options = $.extend({
            factor: 0, // - to +
            type: 'background', // foreground
            direction: 'vertical' // horizontal
        }, options);

        elem.each(function () {
            var working = false;
            var $this = $(this);
            var offset = $this.offset().top;
            var height = $this.outerHeight();
            var dataFactor = $this.data('paroller-factor');
            var dataType = $this.data('paroller-type');
            var dataDirection = $this.data('paroller-direction');

            var factor = (dataFactor) ? dataFactor : options.factor;
            var type = (dataType) ? dataType : options.type;
            var direction = (dataDirection) ? dataDirection : options.direction;
            var bgOffset = Math.round(offset * factor);
            var transform = Math.round((offset - (windowHeight / 2) + height) * factor);

            if (type == 'background') {
                if (direction == 'vertical') {
                    setDirection.bgVertical($this, bgOffset);
                } else if (direction == 'horizontal') {
                    setDirection.bgHorizontal($this, bgOffset);
                }
            } else if (type == 'foreground') {
                if (direction == 'vertical') {
                    setDirection.vertical($this, transform);
                } else if (direction == 'horizontal') {
                    setDirection.horizontal($this, transform);
                }
            }

            var scrollAction = function () {
                working = false;
            };

            $(window).on('scroll', function () {
                if (!working) {
                    var scrolling = $(this).scrollTop();
                    bgOffset = Math.round((offset - scrolling) * factor);
                    transform = Math.round(((offset - (windowHeight / 2) + height) - scrolling) * factor);

                    if (type == 'background') {
                        if (direction == 'vertical') {
                            setDirection.bgVertical($this, bgOffset);
                        } else if (direction == 'horizontal') {
                            setDirection.bgHorizontal($this, bgOffset);
                        }
                    } else if ((type == 'foreground') && (scrolling < documentHeight)) {
                        if (direction == 'vertical') {
                            setDirection.vertical($this, transform);
                        } else if (direction == 'horizontal') {
                            setDirection.horizontal($this, transform);
                        }
                    }

                    window.requestAnimationFrame(scrollAction);
                    working = true;
                }
            }).trigger('scroll');
        });
    };
})(jQuery);

/*!
 * JavaScript Custom Forms : File Module
 *
 * Copyright 2014-2015 PSD2HTML - http://psd2html.com/jcf
 * Released under the MIT license (LICENSE.txt)
 *
 * Version: 1.2.3
 */
! function (e) {
    e.addModule(function (e) {
        "use strict";
        return {
            name: "File",
            selector: 'input[type="file"]',
            options: {
                fakeStructure: '<span class="jcf-file"><span class="jcf-fake-input"></span><span class="jcf-upload-button"><span class="jcf-button-content"></span></span></span>',
                buttonText: "Choose file",
                placeholderText: "No file chosen",
                realElementClass: "jcf-real-element",
                extensionPrefixClass: "jcf-extension-",
                selectedFileBlock: ".jcf-fake-input",
                buttonTextBlock: ".jcf-button-content"
            },
            matchElement: function (e) {
                return e.is('input[type="file"]')
            },
            init: function () {
                this.initStructure(), this.attachEvents(), this.refresh()
            },
            initStructure: function () {
                this.doc = e(document), this.realElement = e(this.options.element).addClass(this.options.realElementClass), this.fakeElement = e(this.options.fakeStructure).insertBefore(this.realElement), this.fileNameBlock = this.fakeElement.find(this.options.selectedFileBlock), this.buttonTextBlock = this.fakeElement.find(this.options.buttonTextBlock).text(this.options.buttonText), this.realElement.appendTo(this.fakeElement).css({
                    position: "absolute",
                    opacity: 0
                })
            },
            attachEvents: function () {
                this.realElement.on({
                    "jcf-pointerdown": this.onPress,
                    change: this.onChange,
                    focus: this.onFocus
                })
            },
            onChange: function () {
                this.refresh()
            },
            onFocus: function () {
                this.fakeElement.addClass(this.options.focusClass), this.realElement.on("blur", this.onBlur)
            },
            onBlur: function () {
                this.fakeElement.removeClass(this.options.focusClass), this.realElement.off("blur", this.onBlur)
            },
            onPress: function () {
                this.fakeElement.addClass(this.options.pressedClass), this.doc.on("jcf-pointerup", this.onRelease)
            },
            onRelease: function () {
                this.fakeElement.removeClass(this.options.pressedClass), this.doc.off("jcf-pointerup", this.onRelease)
            },
            getFileName: function () {
                var t = "",
                    s = this.realElement.prop("files");
                return s && s.length ? e.each(s, function (e, s) {
                    t += (e > 0 ? ", " : "") + s.name
                }) : t = this.realElement.val().replace(/^[\s\S]*(?:\\|\/)([\s\S^\\\/]*)$/g, "$1"), t
            },
            getFileExtension: function () {
                var e = this.realElement.val();
                return e.lastIndexOf(".") < 0 ? "" : e.substring(e.lastIndexOf(".") + 1).toLowerCase()
            },
            updateExtensionClass: function () {
                var e = this.getFileExtension(),
                    t = this.fakeElement.prop("className"),
                    s = t.replace(new RegExp("(\\s|^)" + this.options.extensionPrefixClass + "[^ ]+", "gi"), "");
                this.fakeElement.prop("className", s), e && this.fakeElement.addClass(this.options.extensionPrefixClass + e)
            },
            refresh: function () {
                var e = this.getFileName() || this.options.placeholderText;
                this.fakeElement.toggleClass(this.options.disabledClass, this.realElement.is(":disabled")), this.fileNameBlock.text(e), this.updateExtensionClass()
            },
            destroy: function () {
                this.realElement.insertBefore(this.fakeElement).removeClass(this.options.realElementClass).css({
                    position: "",
                    opacity: ""
                }), this.fakeElement.remove(), this.realElement.off({
                    "jcf-pointerdown": this.onPress,
                    change: this.onChange,
                    focus: this.onFocus,
                    blur: this.onBlur
                }), this.doc.off("jcf-pointerup", this.onRelease)
            }
        }
    })
}(jcf);

/*!
 * JavaScript Cookie v2.1.3
 * https://github.com/js-cookie/js-cookie
 *
 * Copyright 2006, 2015 Klaus Hartl & Fagner Brack
 * Released under the MIT license
 */
;
(function (factory) {
    var registeredInModuleLoader = false;
    if (typeof define === 'function' && define.amd) {
        define(factory);
        registeredInModuleLoader = true;
    }
    if (typeof exports === 'object') {
        module.exports = factory();
        registeredInModuleLoader = true;
    }
    if (!registeredInModuleLoader) {
        var OldCookies = window.Cookies;
        var api = window.Cookies = factory();
        api.noConflict = function () {
            window.Cookies = OldCookies;
            return api;
        };
    }
}(function () {
    function extend() {
        var i = 0;
        var result = {};
        for (; i < arguments.length; i++) {
            var attributes = arguments[i];
            for (var key in attributes) {
                result[key] = attributes[key];
            }
        }
        return result;
    }

    function init(converter) {
        function api(key, value, attributes) {
            var result;
            if (typeof document === 'undefined') {
                return;
            }

            // Write

            if (arguments.length > 1) {
                attributes = extend({
                    path: '/'
                }, api.defaults, attributes);

                if (typeof attributes.expires === 'number') {
                    var expires = new Date();
                    expires.setMilliseconds(expires.getMilliseconds() + attributes.expires * 864e+5);
                    attributes.expires = expires;
                }

                try {
                    result = JSON.stringify(value);
                    if (/^[\{\[]/.test(result)) {
                        value = result;
                    }
                } catch (e) {}

                if (!converter.write) {
                    value = encodeURIComponent(String(value))
                        .replace(/%(23|24|26|2B|3A|3C|3E|3D|2F|3F|40|5B|5D|5E|60|7B|7D|7C)/g, decodeURIComponent);
                } else {
                    value = converter.write(value, key);
                }

                key = encodeURIComponent(String(key));
                key = key.replace(/%(23|24|26|2B|5E|60|7C)/g, decodeURIComponent);
                key = key.replace(/[\(\)]/g, escape);

                return (document.cookie = [
                    key, '=', value,
                    attributes.expires ? '; expires=' + attributes.expires.toUTCString() : '', // use expires attribute, max-age is not supported by IE
                    attributes.path ? '; path=' + attributes.path : '',
                    attributes.domain ? '; domain=' + attributes.domain : '',
                    attributes.secure ? '; secure' : ''
                ].join(''));
            }

            // Read

            if (!key) {
                result = {};
            }

            // To prevent the for loop in the first place assign an empty array
            // in case there are no cookies at all. Also prevents odd result when
            // calling "get()"
            var cookies = document.cookie ? document.cookie.split('; ') : [];
            var rdecode = /(%[0-9A-Z]{2})+/g;
            var i = 0;

            for (; i < cookies.length; i++) {
                var parts = cookies[i].split('=');
                var cookie = parts.slice(1).join('=');

                if (cookie.charAt(0) === '"') {
                    cookie = cookie.slice(1, -1);
                }

                try {
                    var name = parts[0].replace(rdecode, decodeURIComponent);
                    cookie = converter.read ?
                        converter.read(cookie, name) : converter(cookie, name) ||
                        cookie.replace(rdecode, decodeURIComponent);

                    if (this.json) {
                        try {
                            cookie = JSON.parse(cookie);
                        } catch (e) {}
                    }

                    if (key === name) {
                        result = cookie;
                        break;
                    }

                    if (!key) {
                        result[name] = cookie;
                    }
                } catch (e) {}
            }

            return result;
        }

        api.set = api;
        api.get = function (key) {
            return api.call(api, key);
        };
        api.getJSON = function () {
            return api.apply({
                json: true
            }, [].slice.call(arguments));
        };
        api.defaults = {};

        api.remove = function (key, attributes) {
            api(key, '', extend(attributes, {
                expires: -1
            }));
        };

        api.withConverter = init;

        return api;
    }

    return init(function () {});
}));

// For Homepage Slider Controls
function initHomepageSliderControls() {
    jQuery('.homepage-slider-control-blurbs .et_pb_blurb').click(function () {
        var blurb_id = jQuery(this).attr('id');
        var extract_num = blurb_id.match(/\d+/)[0];

        jQuery(this).parents('.et_pb_column').siblings().find('.et_pb_blurb').removeClass('active');
        jQuery(this).addClass('active');
        jQuery('.homepage-fw-slider .et-pb-controllers a:nth-child(' + extract_num + ')').trigger('click');
    })

    jQuery('.et-pb-controllers a').click(function () {
        jQuery('.homepage-fw-slider .et-pb-controllers a').each(function () {
            if (jQuery(this).hasClass('et-pb-active-control')) {
                var dot_text = jQuery(this).text() - 1;
                jQuery('.homepage-slider-control-blurbs .et_pb_blurb.et_pb_blurb_' + dot_text).parents('.et_pb_column').siblings().find('.et_pb_blurb').removeClass('active');
                jQuery('.homepage-slider-control-blurbs .et_pb_blurb.et_pb_blurb_' + dot_text).addClass('active');
            }
        })
    });

    jQuery('.et-pb-slider-arrows a.et-pb-arrow-next').click(function () {

        var dot_length = jQuery('.homepage-fw-slider .et-pb-controllers a').length;
        console.log("length" + dot_length);
        jQuery('.homepage-fw-slider .et-pb-controllers a').each(function () {
            if (jQuery(this).hasClass('et-pb-active-control')) {
                var dot_text = jQuery(this).text();

                if (dot_text == dot_length) {
                    dot_text = 0;
                }

                var next_dot = parseInt(dot_text) + 1;

                jQuery('.et-pb-controllers a:nth-child(' + next_dot + ')').trigger('click');
                console.log(next_dot);
            }
        })
    });

    jQuery('.et-pb-slider-arrows a.et-pb-arrow-prev').click(function () {

        var dot_length = jQuery('.homepage-fw-slider .et-pb-controllers a').length;
        console.log("length" + dot_length);
        jQuery('.homepage-fw-slider .et-pb-controllers a').each(function () {
            if (jQuery(this).hasClass('et-pb-active-control')) {
                var dot_text = jQuery(this).text();

                if (dot_text == 1) {
                    dot_text = dot_length + 1;
                }

                var prev_dot = parseInt(dot_text) - 1;

                jQuery('.et-pb-controllers a:nth-child(' + prev_dot + ')').trigger('click');
                console.log(prev_dot);
            }
        })
    });
}

//-----------------------------------------------------
// Banner Alert Section
//-----------------------------------------------------
function initBannerAlertSection() {
    $alert_banner_session = Cookies.get('announcement_cookie');
    $banner = jQuery('.banner-alert-section');
    $banner.hide();

    //on load
    if ( $alert_banner_session == 1 ) {
        $banner = jQuery('.banner-alert-section'),
            $banner_ht = jQuery($banner).outerHeight();
        
        $banner.hide();

        $banner.slideUp(function () {
            $banner.hide();

            setTimeout(function () {
                //reset
                var $header = jQuery('#main-header'),
                    $header_height = $header.height();

                $header_offset = $header_height - $banner_ht;

                jQuery('#page-container').css('padding-top', $header_height);
                jQuery('body').removeClass('banner-alert-active');
            }, 10);
        });
    } else {
        $banner = jQuery('.banner-alert-section');
        $banner.show();

        if( $banner.length ){
            jQuery('body').addClass('banner-alert-active');
        }
    }

    //on button close
    jQuery('.banner-alert-section .btn-banner-close').click(function (e) {
        Cookies.set("announcement_cookie", 1 );

        var $this = jQuery(this),
            $banner = $this.closest('.banner-alert-section'),
            $banner_ht = jQuery($banner).outerHeight();

        $banner.slideUp(function () {
            $banner.fadeOut();

            setTimeout(function () {
                //reset
                var $header = jQuery('#main-header'),
                    $header_height = $header.height();

                $header_offset = $header_height - $banner_ht;

                jQuery('#page-container').css('padding-top', $header_height);
                jQuery('body').removeClass('banner-alert-active');

            }, 10);
        });

        e.preventDefault();
    });
}

function initTimelineDescription(){

    jQuery('.timeline-description').each(function(){
       var $this =  jQuery(this),
           dataYear = $this.attr('data-year');

        $this.insertAfter('.story-link[title="'+dataYear+'"]');
    });
    jQuery('<div class="custom-line"></div>').insertAfter('.ctl-inner-line');





    var verticalLine = jQuery('.custom-line');
    var section = jQuery('.timeline-section');
    var timelineMaxHeight = jQuery('.timeline-section .timeline-container .ctl-wrapper .ctl-timeline').outerHeight();


    verticalLine.css({
        'height' : "0",
        'max-height' : timelineMaxHeight
    });


    jQuery(window).on('orientationchange resize scroll load',function(){
        if  (section.length){
            var contenHeight = verticalLine.height();
            var scrollTop = jQuery(this).scrollTop(),
                scrollPostion = scrollTop - section.offset().top + 400,
                timelineMaxHeight = jQuery('.timeline-section .timeline-container .ctl-wrapper .ctl-timeline').outerHeight();



            if( scrollTop >= section.offset().top - 500 ) {

                verticalLine.css('height', "100%");
                verticalLine.css({
                    'height' : scrollPostion,
                    'max-height' : timelineMaxHeight
                });
            } else {
                verticalLine.css('height', 0 );
            }
        }

    });
    jQuery(window).on('load',function(){
        verticalLine.css('height', "100%");
    });
    jQuery('.timeline-section .timeline-container .ctl-story .story-link').each(function(){
        var $this = jQuery(this);

        $this.removeAttr('href');
    })


}

function initTopBottomBGClass(){
    var topBG = jQuery('.top-page-bg'),
        botBG = jQuery('.bottom-page-bg');
    if( topBG.length && botBG.length){
        jQuery('body').addClass('with-top-bottom-bg');
    }
}