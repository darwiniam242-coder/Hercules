jQuery( function() {
    // initTeamPerCategory();
});

function initTeamPerCategory(){
    jQuery('.filter-div').click(function(){
        var $data_category = jQuery(this).data('term-id');
        if($data_category == "clear-all"){
            jQuery('.all-person-wrap').show();
            jQuery('.per-category-wrap').hide();
        }else{
            jQuery.ajax({
                type: 'POST',
                url: team_per_category.ajax_url,
                data: {
                    'action': 'get_team_per_category',
                    'team_category_id': $data_category
                },
                success: function(data){
                    jQuery('.all-person-wrap').hide();
                    jQuery('.per-category-wrap .person-row').html(data);
                },
                error: function(data){
                    // console.log(data);
                }
            });

        }
    });

}