(() => {
  const canvas = document.querySelector('canvas')
  const ctx = canvas.getContext('2d')
  const control = document.querySelector('#motion')
  const {sin,cos,PI} = Math
  const tau = 2 * PI
  const stars = Array.from({length:430}, () => [Math.random()*800-400,Math.random()*800-400,Math.random()])
  const palette = Array.from({length:90}, (_,i) => 'hsl('+(191+i)+' 100% 74%)')
  function draw(t) {
    const scale = canvas.width / 800
    ctx.setTransform(scale,0,0,scale,canvas.width/2,canvas.height/2)
    ctx.clearRect(-400,-400,800,800)
    ctx.globalCompositeOperation = 'lighter'
    const aura = ctx.createRadialGradient(0,0,80,0,0,370)
    aura.addColorStop(0,'#31107344')
    aura.addColorStop(.6,'#4924be35')
    aura.addColorStop(1,'#16054100')
    ctx.fillStyle = aura
    ctx.fillRect(-400,-400,800,800)
    ctx.fillStyle = '#c5bcff'
    for(const [x,y,r] of stars){
      ctx.globalAlpha = Math.max(0,1-Math.hypot(x,y)/410)*(.65+.35*sin(x+t))
      ctx.fillRect(x,y,r*2.5,r*2.5)
    }
    ctx.globalAlpha = 1
    // Project rippled latitude rings with a slow change in the viewing angle.
    const tilt = .42 + .23*sin(t*.33)
    const a = cos(tilt), b = sin(tilt)
    ctx.save()
    ctx.rotate(-.47)
    for(let row=1;row<112;row++){
      const lat = PI*row/112
      const h = cos(lat), w = sin(lat)
      const count = Math.ceil(245*w)
      for(let j=0;j<count;j++){
        const u = tau*j/count + t*.12
        const ripple = sin(4*u+6*h+t*.43)*w + .44*cos(7*u-9*h-t*.6)*w
        const radius = 236+22*ripple
        const x = radius*w*cos(u)
        const z = radius*w*sin(u)
        const y = radius*h + 17*ripple
        const depth = (z*a+y*b)/270
        const size = 1.65+depth*.83+.32*ripple
        const hue = Math.max(0, Math.min(89, Math.floor(52 + .12*x + 13*ripple)))
        ctx.fillStyle = palette[hue]
        ctx.globalAlpha = Math.min(1,.5+.36*depth+.11*ripple)
        ctx.fillRect(x,y*a-z*b,size,size)
      }
    }
    ctx.restore()
    ctx.globalAlpha = 1
    for(let i=0;i<3;i++){
      ctx.save()
      ctx.rotate([-.48,.77,-1.14][i]+.06*sin(t*.25))
      const rx = 350-i*22, ry = 108+i*43
      ctx.strokeStyle = ['#a894ff7d','#9377ff42','#6abfff42'][i]
      ctx.beginPath()
      ctx.ellipse(0,0,rx,ry,0,0,tau)
      ctx.stroke()
      const phase = i*2.3+t*(.26+i*.07)
      ctx.fillStyle = '#e7deff'
      ctx.shadowColor = '#a278ff'
      ctx.shadowBlur = 16
      ctx.beginPath()
      ctx.arc(rx*cos(phase),ry*sin(phase),4-i*.55,0,tau)
      ctx.fill()
      ctx.restore()
    }
  }
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let playing = !reduced.matches, visible = false, frame, last = 0, elapsed = 0
  function tick(now) {
    if(now-last >= 33){
      elapsed += Math.min(now-last,60)/1000
      last = now
      draw(elapsed)
    }
    frame = requestAnimationFrame(tick)
  }
  function update(){
    cancelAnimationFrame(frame)
    control.textContent = playing ? 'Ⅱ' : '▶'
    control.setAttribute('aria-label', playing ? 'Pause animation' : 'Play animation')
    if(playing && visible) frame = requestAnimationFrame(tick)
  }
  control.onclick = () => { playing = !playing; update() }
  reduced.onchange = () => { playing = !reduced.matches; update() }
  new IntersectionObserver(([entry]) => {visible = entry.isIntersecting; update()}).observe(canvas)
  new ResizeObserver(() => {
    canvas.width = canvas.height = Math.min(1500,canvas.clientWidth * Math.max(1.5, devicePixelRatio))
    draw(elapsed)
  }).observe(canvas)
})()
