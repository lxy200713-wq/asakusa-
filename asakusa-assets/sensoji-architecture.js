// Modelled from the Nakamise-facing elevation of Hozomon and the five-storey pagoda.
// All measurements are scene units. Both landmarks share the same lacquer and roof palette.
window.createSensojiArchitecture = function (THREE, mergeGeos) {
  const material = (color, roughness = .78, metalness = 0) =>
    new THREE.MeshStandardMaterial({ color: new THREE.Color(color).convertSRGBToLinear(), roughness, metalness });
  const cinnabar = material(0xb33e28), shadedRed = material(0x773321);
  const wood = material(0x493024), cream = material(0xe7d7b7);
  const stone = material(0x98918a), tile = material(0x434a4a, .59, .19);
  const cap = material(0x424c53, .43, .24), brass = material(0xc9a357, .46, .39);
  const dark = material(0x303333), railRed = material(0xbd4b31);
  tile.side = THREE.DoubleSide;
  // Fine longitudinal grain beneath the lacquer, shared by beams and columns.
  const board = document.createElement('canvas');
  board.width = 256; board.height = 512;
  const pen = board.getContext('2d');
  pen.fillStyle = '#f4ece1'; pen.fillRect(0,0,256,512);
  for (let i=0;i<440;i++) {
    const x = i*57.83 % 256;
    pen.strokeStyle = i%4 ? 'rgba(71,36,15,.08)' : 'rgba(255,255,255,.37)';
    pen.beginPath(); pen.moveTo(x,0);
    pen.bezierCurveTo(x+4*Math.sin(i),160,x-3*Math.cos(i),340,x,512);
    pen.stroke();
  }
  const grain = new THREE.CanvasTexture(board);
  grain.anisotropy = 4;
  for (const finish of [wood,cinnabar,railRed,shadedRed]) {
    finish.map = grain; finish.bumpMap = grain; finish.bumpScale = .013;
    finish.roughness = .48;
  }

  // Keep hundreds of small rafter tips, bracket blocks and rails in one draw per material.
  function assembly(name) {
    const group = new THREE.Group(), batches = new Map();
    group.name = name;
    function add(geometry, mat, x = 0, y = 0, z = 0) {
      geometry.translate(x, y, z);
      if (!batches.has(mat)) batches.set(mat, []);
      batches.get(mat).push(geometry);
    }
    function box(mat, w, h, d, x, y, z) {
      add(new THREE.BoxGeometry(w, h, d), mat, x, y, z);
    }
    function cylinder(mat, top, bottom, h, x, y, z, sides = 16) {
      add(new THREE.CylinderGeometry(top, bottom, h, sides), mat, x, y, z);
    }
    function finish() {
      for (const [mat, parts] of batches) {
        const mesh = new THREE.Mesh(mergeGeos(parts), mat);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        group.add(mesh);
      }
      return group;
    }
    return {group, add, box, cylinder, finish};
  }

  // Four rising slopes. A long ridge makes the gate's broad roof; a point makes the tower's pyramids.
  // Each UV cell spans one tile between two raised rolls.
  const coursesMap = document.createElement('canvas');
  coursesMap.width = coursesMap.height = 256;
  const glaze = coursesMap.getContext('2d');
  const curveShade = glaze.createLinearGradient(0,0,256,0);
  for (const [stop,value] of [[0,'#565d64'],[.18,'#b5bfc8'],[.55,'#e5ebed'],[.86,'#a6b2ba'],[1,'#666d73']])
    curveShade.addColorStop(stop,value);
  glaze.fillStyle = curveShade;
  glaze.fillRect(0,0,256,256);
  const seam = glaze.createLinearGradient(0,0,0,256);
  seam.addColorStop(0,'rgba(0,0,0,.76)');
  seam.addColorStop(.13,'rgba(0,0,0,.08)');
  seam.addColorStop(.91,'rgba(0,0,0,0)');
  seam.addColorStop(.97,'rgba(255,255,255,.56)');
  seam.addColorStop(1,'rgba(0,0,0,.4)');
  glaze.fillStyle = seam;
  glaze.fillRect(0,0,256,256);
  const ceramic = tile.clone();
  ceramic.map = new THREE.CanvasTexture(coursesMap);
  ceramic.map.wrapS = ceramic.map.wrapT = THREE.RepeatWrapping;
  ceramic.map.anisotropy = 16;
  ceramic.bumpMap = ceramic.map;
  ceramic.bumpScale = .026;
  ceramic.roughness = .47;
  function roof(b, width, depth, ridge, height, y, lift) {
    const edge = (x,z) => lift * Math.pow(Math.abs(x/width * z/depth), 3);
    function slope(a, aTop, end, endTop, bays) {
      const points = [], uvs = [], indices = [];
      const across = 32, courses = 14;
      function point(u,t) {
        const x0 = a[0]+(end[0]-a[0])*u, z0 = a[1]+(end[1]-a[1])*u;
        const x1 = aTop[0]+(endTop[0]-aTop[0])*u, z1 = aTop[1]+(endTop[1]-aTop[1])*u;
        return new THREE.Vector3(x0+(x1-x0)*t, y+height*Math.pow(t,1.45)+edge(x0,z0)*(1-t), z0+(z1-z0)*t);
      }
      for(let j=0;j<=courses;j++) for(let i=0;i<=across;i++) {
        const v=point(i/across,j/courses); points.push(v.x,v.y,v.z); uvs.push(i/across*bays,j/courses*Math.round(Math.hypot(height,depth)/.66));
        if(j<courses && i<across) {
          const n=j*(across+1)+i; indices.push(n,n+1,n+across+1,n+1,n+across+2,n+across+1);
        }
      }
      const geo=new THREE.BufferGeometry();
      geo.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
      geo.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));
      geo.setIndex(indices); geo.computeVertexNormals(); b.add(geo,width>10 ? ceramic : tile);
      // Half-round tile rolls cast a small relief shadow even when the sun is very low.
      for(let i=0;i<=bays;i++) {
        const u=i/bays, verts=[];
        for(let j=0;j<=4;j++) {
          const v=point(u,j/4); v.y+=.018; verts.push(v);
        }
        const curve=new THREE.CatmullRomCurve3(verts);
        b.add(new THREE.TubeGeometry(curve,width>10?24:12,.082,8,false),cap);
        if(width>10 && a[1]===depth && end[1]===depth) {
          const tip=verts[0];
          b.add(new THREE.CylinderGeometry(.107,.107,.13,16).rotateX(Math.PI/2),cap,tip.x,tip.y,tip.z);
          b.add(new THREE.TorusGeometry(.073,.013,5,16),tile,tip.x,tip.y,tip.z+.068);
        }
      }
      const run=[];
      for(let i=0;i<=12;i++) run.push(point(i/12,0));
      for(const [offset,radius,mat] of [[-.08,.115,wood],[.015,.095,cap]]) {
        const curve = new THREE.CatmullRomCurve3(run.map(p=>p.clone().add(new THREE.Vector3(0,offset,0))));
        b.add(new THREE.TubeGeometry(curve,12,radius,6,false),mat);
      }
      for(let i=0;i<bays;i++) {
        const p=point((i+.5)/bays,.025);
        b.box(cream,.106,.11,.12,p.x,p.y-.19,p.z);
      }
    }
    const front=[-width,depth], right=[width,depth], back=[width,-depth], left=[-width,-depth];
    const lo=[-ridge,0], hi=[ridge,0];
    slope(front,lo,right,hi,Math.ceil(width*3.7));
    slope(right,hi,back,hi,Math.ceil(depth*3.5));
    slope(back,hi,left,lo,Math.ceil(width*3.7));
    slope(left,lo,front,lo,Math.ceil(depth*3.5));
    if(ridge>.1) {
      b.box(tile,ridge*2+.35,.32,.39,0,y+height+.10,0);
      for(const sign of [-1,1]) {
        b.box(cap,.26,.49,.5,sign*ridge,y+height+.25,0);
      }
    }
  }

  // Kumimono: projecting red arms with the exposed cream ends visible beneath the eaves.
  function brackets(b,x,y,z,sign,scale) {
    for(let k=0;k<3;k++) {
      const zi=z+sign*k*.24*scale, yi=y+k*.22*scale;
      b.box(shadedRed,(.63+k*.25)*scale,.18*scale,.5*scale,x,yi,zi);
      for(const side of [-1,1]) {
        b.box(cream,.16*scale,.19*scale,.15*scale,x+side*(.23+k*.12)*scale,yi+.05*scale,zi+sign*.22*scale);
      }
    }
  }
  function rail(b,w,d,y,h) {
    for(const sign of [-1,1]) {
      for(const dy of [.28,h]) {
        b.box(railRed,w,.11,.13,0,y+dy,sign*d/2);
        b.box(railRed,.13,.11,d,sign*w/2,y+dy,0);
      }
      const nw=Math.ceil(w/1.18), nd=Math.ceil(d/1.18);
      for(let i=0;i<=nw;i++) b.box(cinnabar,.12,h+.10,.12,w*(i/nw-.5),y+h/2,sign*d/2);
      for(let i=1;i<nd;i++) b.box(cinnabar,.12,h+.10,.12,sign*w/2,y+h/2,d*(i/nd-.5));
    }
  }

  function lanternSkin(center, inscription = '小舟町') {
    const c=document.createElement('canvas'); c.width=1536; c.height=1536;
    const ctx=c.getContext('2d'); ctx.scale(3,3);
    const light=ctx.createLinearGradient(0,0,0,512);
    for(const [at,red,black] of [[0,'#571609','#141517'],[.17,'#ae2814','#2f3029'],[.48,'#ef4822','#484538'],[.85,'#ae2412','#272822'],[1,'#541306','#121410']])
      light.addColorStop(at,center?red:black);
    ctx.fillStyle=light; ctx.fillRect(0,0,512,512);
    for(let y=0;y<512;y+=512/44) {
      ctx.fillStyle='rgba(51,24,13,.25)'; ctx.fillRect(0,y,512,2);
      ctx.fillStyle='rgba(255,216,163,.18)'; ctx.fillRect(0,y+2,512,1);
    }
    ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.font='900 106px "Hiragino Mincho ProN","Yu Mincho",serif';
    ctx.lineWidth=3; ctx.strokeStyle=center?'#e6cdb0':'#2c2418'; ctx.fillStyle=center?'#281c16':'#d5ad5c';
    const text=center?inscription:'奉納';
    for(const x of [128,384]) [...text].forEach((char,i)=>{
      const y=256+(i-(text.length-1)/2)*108;
      ctx.strokeText(char,x,y,70); ctx.fillText(char,x,y,70);
    });
    const map=new THREE.CanvasTexture(c); map.anisotropy=8;
    if ('colorSpace' in map) map.colorSpace=THREE.SRGBColorSpace; else map.encoding=THREE.sRGBEncoding;
    return new THREE.MeshStandardMaterial({map,emissiveMap:map,emissive:0xffac72,emissiveIntensity:.09,roughness:.89});
  }
  function paperBody(radius,height) {
    const profile = [];
    const ribs = 44, rings = ribs*4;
    for(let i=0;i<=rings;i++) {
      const v=i/rings, t=2*v-1;
      const r=Math.pow(1-.91*Math.pow(t,4),.25);
      profile.push(new THREE.Vector2(radius*r*(1+.0045*Math.cos(v*ribs*Math.PI*2)),height*(v-.5)));
    }
    return new THREE.LatheGeometry(profile,80).rotateY(-Math.PI/2);
  }
  function gate() {
    const b=assembly('宝蔵門'), core=material(0x703526);
    const pitch=4.2, xs=[-10.5,-6.3,-2.1,2.1,6.3,10.5];
    for(const z of [-3.55,0,3.55]) for(const x of xs) {
      b.cylinder(stone,.41,.47,.36,x,.18,z);
      b.cylinder(cinnabar,.37,.42,6.48,x,3.54,z,24);
    }
    for(const sign of [-1,1]) {
      const z=sign*3.55;
      for(const y of [5.55,6.52]) b.box(shadedRed,22,.37,.65,0,y,z);
      for(const x of xs) brackets(b,x,6.75,z,sign,1.4);
      for(let i=-10;i<=10;i++) {
        b.box(cream,.66,.48,.13,i,6.08,z+sign*.035);
        b.box(cinnabar,.12,.6,.2,i+.5,6.08,z+sign*.08);
      }
    }
    for(const x of [-2*pitch,2*pitch]) {
      // Guardian bays occupy the two outside spans; the three middle doors are walk-throughs.
      b.box(core,3.6,5.0,5.9,x,2.72,0);
      b.box(wood,3.25,4.2,.19,x,2.63,3.04);
      for(let i=-5;i<=5;i++) b.box(shadedRed,.078,4.25,.10,x+i*.27,2.66,3.24);
      for(const y of [.52,1.68,4.82]) b.box(cinnabar,3.55,.17,.16,x,y,3.29);
    }
    const centerSkin=lanternSkin(true), sideSkin=lanternSkin(false);
    for(const x of [-pitch,0,pitch]) {
      const isCenter=x===0, radius=isCenter?1.33:1.07, h=isCenter?2.94:2.54, y=3.93;
      const geom=paperBody(radius,h);
      b.add(geom,isCenter?centerSkin:sideSkin,x,y,2.83);
      for(const s of [-1,1]) {
        for (const offset of [.48,.536]) {
          b.add(new THREE.TorusGeometry(radius*(offset===.48?.676:.59),.027,6,64).rotateX(Math.PI/2),brass,x,y+s*h*offset,2.83);
        }
        b.cylinder(dark,radius*.59,radius*.59,.18,x,y+s*h*.51,2.83);
        b.cylinder(brass,radius*.54,radius*.54,.14,x,y+s*(h*.51+.11),2.83);
      }
      const hangerTop=6.7, hangerBottom=y+h*.5+.16;
      b.cylinder(wood,.052,.052,hangerTop-hangerBottom,x,(hangerBottom+hangerTop)/2,2.83,8);
    }
    roof(b,14.45,6.5,9.4,2.26,7.48,.59);
    b.box(cinnabar,23.6,.34,8.9,0,9.63,0);
    rail(b,23.4,8.65,9.79,.87);
    b.box(cream,20.9,3.25,6.65,0,11.43,0);
    for(const sign of [-1,1]) {
      for(let i=-5;i<=5;i++) {
        const x=i*2.06, z=sign*3.42;
        b.box(cinnabar,.24,3.35,.32,x,11.48,z);
        brackets(b,x,12.93,z,sign,1.25);
      }
      for(const y of [10.25,11.1,12.43,13.08]) b.box(cinnabar,21.4,.19,.28,0,y,sign*3.42);
    }
    roof(b,13.75,6.8,8.83,4.4,13.65,.68);
    const g=b.finish(); g.userData.lanternMaterials=[centerSkin,sideSkin]; return g;
  }

  function pagoda() {
    const b=assembly('五重塔');
    b.box(stone,7.85,.78,7.85,0,.39,0);
    b.box(wood,7.4,.25,7.4,0,.91,0);
    let tip;
    for(let i=0;i<5;i++) {
      const y=1.03+i*3.08,w=5.7-i*.46, half=w*.5;
      b.box(cream,w,2.32,w,0,y+1.10,0);
      for(const sign of [-1,1]) {
        for(let col=-1;col<=1;col++) {
          b.box(wood,w*.21,1.45,.08,col*w*.28,y+.98,sign*(half+.04));
          b.box(wood,.08,1.45,w*.21,sign*(half+.04),y+.98,col*w*.28);
        }
        for(let col=0;col<=4;col++) {
          const x=w*(col/4-.5);
          b.box(cinnabar,.17,2.46,.20,x,y+1.14,sign*(half+.13));
          b.box(cinnabar,.20,2.46,.17,sign*(half+.13),y+1.14,x);
          brackets(b,x,y+2.08,sign*half,sign,.72);
        }
      }
      b.box(shadedRed,w+.9,.17,w+.9,0,y+.12,0);
      rail(b,w+.7,w+.7,y+.22,.53);
      const halfRoof=half+1.8, rise=i===4?2.62:1.72;
      roof(b,halfRoof,halfRoof,0,rise,y+2.42,i===4?.47:.40);
      tip=y+2.42+rise;
    }
    b.cylinder(brass,.26,.56,.45,0,tip+.19,0);
    b.cylinder(brass,.075,.13,5.2,0,tip+2.74,0);
    // The sorin is crowned by nine open rings, a flame-shaped water finial, and a jewel.
    for(let i=0;i<9;i++) {
      const radius=.56-i*.028;
      b.add(new THREE.TorusGeometry(radius,.059,6,24).rotateX(Math.PI/2),brass,0,tip+.55+i*.35,0);
    }
    for(let i=0;i<8;i++) {
      const a=i*Math.PI/4, curve=new THREE.CatmullRomCurve3([
        new THREE.Vector3(0,tip+3.22,0),
        new THREE.Vector3(Math.cos(a)*.31,tip+3.9,Math.sin(a)*.31),
        new THREE.Vector3(Math.cos(a)*.14,tip+4.66,Math.sin(a)*.14),
        new THREE.Vector3(0,tip+4.98,0)]);
      b.add(new THREE.TubeGeometry(curve,8,.035,4,false),brass);
    }
    b.add(new THREE.SphereGeometry(.20,12,8),brass,0,tip+5.48,0);
    return b.finish();
  }
  function mainHall() {
    const b = assembly('浅草寺 本堂');
    const doors = material(0x211b19);
    const roofTiles = material(0x242d36, .54, .12);
    const hallRed = cinnabar.clone();
    hallRed.emissive.setHex(0x190401);
    const shoji = material(0xbfb29a);
    shoji.emissive.setHex(0xffc786);
    const sill = material(0x33291f);
    const paper = lanternSkin(true, '志ん橋');
    b.box(stone, 38, 2.8, 21, 0, 1.4, 0);
    for (let i = 0; i < 14; i++) {
      const height = .2 * (14-i);
      b.box(wood,30,.035,.035,0,height-.066,10.94+i*.47);
      b.box(stone, 30, height, .48, 0, height/2, 10.7+i*.47);
    }
    b.box(wood, 34, 8.8, 17, 0, 7, -.9);
    for (let i=-3; i<=3; i++) {
      const x = i*4.6;
      b.box(doors, 4.5, 5.65, .28, x, 5.64, 7.75);
      for(const sign of [-1,1]) {
        b.box(wood,.14,5.6,.15,x+sign*2.12,5.64,7.94);
        b.box(brass,.031,5.42,.06,x+sign*1.98,5.64,7.96);
        for(let k=0;k<8;k++) b.add(new THREE.SphereGeometry(.048,8,6),brass,x+sign*1.81,3.25+k*.67,8);
      }
      b.box(brass,.044,5.6,.06,x,5.62,7.92);
      for (const y of [3.08,5.64,8.21]) {
        b.add(new THREE.BoxGeometry(.81,.81,.07).rotateZ(Math.PI/4),brass,x,y,7.94);
        b.add(new THREE.BoxGeometry(.58,.58,.07).rotateZ(Math.PI/4),wood,x,y,8);
        b.add(new THREE.BoxGeometry(.32,.32,.07).rotateZ(Math.PI/4),brass,x,y,8.05);
      }
      b.box(cream,4.3,1.25,.25,x,9.34,7.82);
      for(let j=-6;j<=6;j++) b.box(wood,.1,1.26,.12,x+j*.31,9.34,8);
    }
    for(let i=-3.5;i<=3.5;i++) {
      const x=i*4.6;
      b.cylinder(hallRed,.38,.44,8.7,x,7.16,10.1,24);
      b.cylinder(dark,.49,.52,.61,x,3.1,10.1);
      b.cylinder(brass,.46,.46,.09,x,3.45,10.1);
      brackets(b,x,10.64,10.1,1,1.65);
    }
    for(const y of [8.65,10.3,11.42]) b.box(hallRed,36,.46,.58,0,y,10.1);
    roof(b,21,13,13.5,12.4,11.8,1.48);
    for(let i=-54;i<=54;i++) {
      const x=i*.34;
      const y=11.58+1.48*Math.pow(Math.abs(x/21),3);
      b.box(wood,.15,.2,2.68,x,y,11.49);
      b.box(cream,.105,.11,.04,x,y,12.85);
    }
    b.add(paperBody(1.71,3.46),paper,0,7.61,11.2);
    for(const y of [5.85,9.36]) b.cylinder(brass,.98,.98,.23,0,y,11.2);
    b.cylinder(dark,.065,.065,2,0,10.47,11.2);
    for (const side of [-1,1]) {
      const x = side*14;
      b.box(wood,5,3.45,22,x,1.73,29);
      for(let i=0;i<9;i++) {
        const z=19+i*2.5;
        b.cylinder(shadedRed,.115,.14,3.6,side*10.65,1.8,z);
        b.cylinder(stone,.19,.22,.22,side*10.65,.11,z);
        b.box(sill,.58,.17,.38,side*10.65,3.21,z);
        b.box(shadedRed,1.9,.16,.19,side*10.7,3.45,z);
        for(const y of [.9,2.77]) b.box(sill,.38,.14,2.5,side*11.34,y,z);
        for(let j=-4;j<=4;j++) b.box(wood,.075,1.8,.039,side*11.34,1.83,z+j*.245);
        for(const y of [1.42,1.95,2.48]) b.box(wood,.085,.045,2.24,side*11.34,y,z);
        b.box(sill,.15,2.85,.15,side*11.3,1.47,z+1.16);
        b.box(i%3===1?wood:shoji,.1,1.65,2.15,side*11.46,1.86,z);
      }
      b.box(hallRed,.34,.36,22,side*10.65,3.43,29);
      b.box(sill,.25,.22,23,side*9.36,3.51,29);
      for(let j=0;j<=80;j++) {
        const z=17.5+j*.2875;
        b.add(new THREE.CylinderGeometry(.052,.066,5,8).rotateZ(side*(.36-Math.PI/2)),cap,side*11.7,4.61,z);
        b.box(wood,.9,.105,.09,side*9.74,3.46,z);
      }
      for(const slope of [-1,1]) b.add(new THREE.BoxGeometry(5,.25,23).rotateZ(-slope*.36),roofTiles,x+slope*2.3,4.48,29);
    }
    const hall = b.finish();
    hall.userData.lights = [paper,hallRed,shoji];
    return hall;
  }
  return {gate,pagoda,mainHall};
};
