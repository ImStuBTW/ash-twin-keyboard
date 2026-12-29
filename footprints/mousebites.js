// TH Angled Power Switch Footprint
// Uses OS102011MA1QN1 Switch

module.exports = {
  params: {
    designator: 'MH', // for button
  },
  body: p => `
    (module Mouse_Bites (layer F.Cu) (tedit 5A02FE31)
    
    ${p.at /* parametric position */}

    ${'' /* footprint reference */}
    (pad "" np_thru_hole circle (at 0 0 ${p.r}) (size 0.6 0.6) (drill 0.6) (layers "*.Cu" "*.Mask"))
    (pad "" np_thru_hole circle (at 0 1.3 ${p.r}) (size 0.6 0.6) (drill 0.6) (layers "*.Cu" "*.Mask"))
    (pad "" np_thru_hole circle (at 0 -1.3 ${p.r}) (size 0.6 0.6) (drill 0.6) (layers "*.Cu" "*.Mask"))
    (pad "" np_thru_hole circle (at 0 2.6 ${p.r}) (size 0.6 0.6) (drill 0.6) (layers "*.Cu" "*.Mask"))
    (pad "" np_thru_hole circle (at 0 -2.6 ${p.r}) (size 0.6 0.6) (drill 0.6) (layers "*.Cu" "*.Mask"))
  )
  `
}