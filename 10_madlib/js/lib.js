function write(){
    let weather = document.getElementById("wea").value;

    let verbing = document.getElementById("vering").value;

    let verb = document.getElementById("ver").value;

    let ani = document.querySelector('input[name="animal"]:checked').value;
    console.log(ani);
    if (ani == "capybara"){
        document.getElementById("funnycuties").innerHTML = '<img src="images/capybara.jpg" alt=capybara image=fluid>';
    }else if (ani == "rat"){
        document.getElementById("funnycuties").innerHTML = '<img src="images/rat.jpg" alt=rat image=fluid>';
    }else if (ani == "cat"){
        document.getElementById("funnycuties").innerHTML = '<img src="images/cat.jpg" alt=cat image=fluid>';
    }else if (ani == "coyote"){
        document.getElementById("funnycuties").innerHTML = '<img src="images/coyote.jpg" alt=coyote image=fluid>';
    }else if (ani == "gecko"){
        document.getElementById("funnycuties").innerHTML = '<img src="images/gecko.jpg" alt=gecko image=fluid>'; 
    }else if (ani == "opossum"){
        document.getElementById("funnycuties").innerHTML = '<img src="images/opossum.jpg" alt=opossum image=fluid>';
    }

    let bodypart = document.getElementById("bp").value;

    let adjective = document.getElementById("adj").value;

    let facial = document.getElementById("fex").value;

    let verbs = document.getElementById("vers").value;

    let verbed = document.getElementById("vered").value;

    let adject = document.getElementById("adje").value;

    let feeling = document.getElementById("fee").value;

    let vrb = document.getElementById("veb").value;

    let veing = document.getElementById("vebing").value;

    let eb = document.getElementById("erb").value;

    let reb = document.getElementById("fverb").value;

    let adverb = document.getElementById("adv").value;

    let erbs = document.getElementById("svers").value;

    let bodpar = document.getElementById("bop").value;

    let erbing = document.getElementById("ving").value;

    let vehicle = document.getElementById("veh").value;

    let averb = document.getElementById("abd").value;



    document.getElementById("output").innerHTML += `<p>On a ${weather} day, you were ${verbing} through a forest when you hear an injured cry of an animal echoing through the forest. After hearing the cry you ${verb} towards the sound and find a ${ani}. Its ${bodypart} was hurt badly by a hunting trap. Its wound was ${adjective} and looked ${facial}, the ${ani} ${verbs} in pain.

	Gently you ${verbed} in hope to help the ${adject} thing. But the ${ani} is ${feeling} and tries to ${vrb} away. You try to calm it down by ${veing} and it works only slightly. Slowly the ${ani} starts to calm down and relax. Finally the ${ani} allows you to ${eb} it up into your arms.

	Slowly you ${reb} out of the forest holding the ${ani} ${adverb} in your arms. The ${ani} ${erbs} in your arms and rests its ${bodpar} on your shoulder. You reach the end of the forest still ${erbing} the ${ani} in your arms. You finally reach your ${vehicle} and ${averb} put the ${ani} down on the back seats and prepare to drive to the vet.
</p>`;
};