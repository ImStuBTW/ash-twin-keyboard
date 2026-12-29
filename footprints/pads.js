module.exports = {
  params: {
    designator: 'TH', // for button
    A: { type: 'net', value: undefined },
    B: { type: 'net', value: undefined },
    C: { type: 'net', value: undefined },
    D: { type: 'net', value: undefined }
  },
  body: p => `
    (module Through_Hole (layer F.Cu) (tedit 5A02FE31)
    
    ${p.at /* parametric position */}

    ${'' /* footprint reference */}
    (pad "1" smd roundrect (at 0 3.81 ${p.r}) (size 2.6 1.6) (layers "*.Cu" "*.Mask") ${p.A.str})
    (pad "2" smd roundrect (at 0 1.27 ${p.r}) (size 2.6 1.6) (layers "*.Cu" "*.Mask") ${p.B.str})
    (pad "3" smd roundrect (at 0 -1.27 ${p.r}) (size 2.6 1.6) (layers "*.Cu" "*.Mask") ${p.C.str})
    (pad "3" smd roundrect (at 0 -3.81 ${p.r}) (size 2.6 1.6) (layers "*.Cu" "*.Mask") ${p.D.str})
  )
  `
}