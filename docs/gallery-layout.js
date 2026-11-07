// Shared helical composition: an open front, then the sides and rear of the tube.
export const GALLERY_ANGLE=60*Math.PI/180;
export function galleryPlacement(distance,width,height,mobile=false){
 const angle=distance*GALLERY_ANGLE,front=mobile?2.45:3.1,span=mobile?3.15:4.45;
 const focus=Math.exp(-distance*distance*3.8);
 const yaw=angle-.12*Math.sin(angle);
 return {x:Math.sin(angle)*span,y:-distance*height*.46,
  z:Math.cos(angle)*front,angle,yaw,scale:.86+.14*focus,focus};
}

// Small bounded drift; the scroll composition remains the reference pose.
export function galleryDrift(index,time,mobile=false,still=false){
 if(still)return {x:0,y:0,z:0,yaw:0,roll:0};
 const phase=index*1.73,strength=mobile?.55:1;
 return {x:Math.sin(time*.47+phase)*.018*strength,
  y:Math.sin(time*.63+phase)*.032*strength,
  z:Math.sin(time*.39+phase*.8)*.022*strength,
  yaw:Math.sin(time*.43+phase)*.006*strength,
  roll:Math.sin(time*.51+phase)*.003*strength};
}
