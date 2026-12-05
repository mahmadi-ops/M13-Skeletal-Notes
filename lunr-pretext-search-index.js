var ptx_lunr_search_style = "textbook";
var ptx_lunr_docs = [
{
  "id": "frontmatter-3",
  "level": "1",
  "url": "frontmatter-3.html",
  "type": "Preface",
  "number": "",
  "title": "Preface",
  "body": " Preface  These are skeletal notes. Every section carries the definitions, the statements of the theorems, and the outline of each example and each proof but the details are left blank, and we fill them in together in class. What you are holding is the scaffolding of the course; the mathematics gets written into it as we do it.  So bring them with you. Before each class, print the section we are about to cover, or download it and annotate it on a tablet the PDF button in the navigation bar gives you the whole book as one file to print from. Then complete the blanks in class as we work through the material. A page you filled in yourself is worth more later than any set of notes handed to you finished.  Everything for this course lives here: the notes themselves, the assignments, the review problems for each exam, and the solutions. Each item is added as we reach it, so check back regularly rather than assuming a page is final. Solutions to an assignment are posted only after its due date has passed; the review sets are posted the same way.  The problems are all gathered in the chapter Assignments, Review Problems, and Exams. There are ten assignments, which are graded, and four sets of review problems, which are not the review sets collect everything the assignments left over, and they are fair game on an exam. Assignments are due at 11:59 PM on the day shown below.     Assignments  Due day, at 11:59 PM    1, 2, 4, 5, 7, 8, 10  Friday    3, 6, 9  Wednesday (exam weeks 3, 6, and 9)     You hand your work in through Gradescope, not through this site. The steps how to upload a scan or a photo of your written solutions, and how to tell Gradescope which page holds which problem are under Submitting Your Assignments in Gradescope in the course syllabus. Read them once before the first assignment is due; a submission with the pages mismatched is the most common way points get lost for reasons that have nothing to do with the mathematics.  One more thing worth knowing before you start: each of the ten assignment pages carries a Socratic AI tutor that will coach you when you are stuck, without ever giving an answer away. How it works, what it will and will not do, and what to keep out of the chat are all set out under Using the AI Tutor, below the list of contents of that chapter.  "
},
{
  "id": "frontmatter-3-2",
  "level": "2",
  "url": "frontmatter-3.html#frontmatter-3-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "skeletal "
},
{
  "id": "sec-skel-hyp-definitions",
  "level": "1",
  "url": "sec-skel-hyp-definitions.html",
  "type": "Section",
  "number": "1.1",
  "title": "Definitions and Derivatives",
  "body": " Definitions and Derivatives  The hyperbolic cosine is defined as   and the hyperbolic sine is defined as   Find the derivatives and by differentiating the two definitions.     Blank workspace for a handwritten derivation.    "
},
{
  "id": "sec-skel-hyp-definitions-2",
  "level": "2",
  "url": "sec-skel-hyp-definitions.html#sec-skel-hyp-definitions-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "hyperbolic cosine "
},
{
  "id": "sec-skel-hyp-definitions-3",
  "level": "2",
  "url": "sec-skel-hyp-definitions.html#sec-skel-hyp-definitions-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "hyperbolic sine "
},
{
  "id": "sec-skel-hyp-graphs",
  "level": "1",
  "url": "sec-skel-hyp-graphs.html",
  "type": "Section",
  "number": "1.2",
  "title": "Graph, Domain, and Range of <span class=\"process-math\">\\(\\cosh x\\)<\/span> and <span class=\"process-math\">\\(\\sinh x\\)<\/span>",
  "body": " Graph, Domain, and Range of and  Since and are built from the two exponentials and , their graphs are easiest to understand by sketching those exponentials first. See and .   The graph of . The curve is squeezed between the two exponentials and , approaching the first as and the second as .     s(t) = (t, (exp(t) - exp(-t))\/2)  ep(t) = (t, exp(t)\/2)  em(t) = (t, -exp(-t)\/2)        y=\\sinh x    y=\\frac12 e^{x}    y=-\\frac12 e^{-x}               From the graph, read off the domain, the range, and the symmetry of .     Blank box with rows labelled Domain, Range, and Symmetry, for observations about hyperbolic sine.    The graph suggests that hugs when is large and positive, and hugs when is large and negative. Confirm this observation.     Blank workspace for confirming the limiting behaviour of hyperbolic sine by hand.     The graph of . The curve is the sum of the two exponentials and , so it lies above both and has its minimum value at .     c(t) = (t, (exp(t) + exp(-t))\/2)  ep(t) = (t, exp(t)\/2)  em(t) = (t, exp(-t)\/2)         y=\\cosh x    y=\\frac12 e^{x}    y=\\frac12 e^{-x}    1                From the graph, read off the domain, the range, and the symmetry of .     Blank box with rows labelled Domain, Range, and Symmetry, for observations about hyperbolic cosine.    The graph suggests that hugs when is large and positive, and hugs when is large and negative, while never dropping below . Confirm these observations.     Blank workspace for confirming the limiting behaviour of hyperbolic cosine by hand.    "
},
{
  "id": "fig-skel-hyp-sinh-graph",
  "level": "2",
  "url": "sec-skel-hyp-graphs.html#fig-skel-hyp-sinh-graph",
  "type": "Figure",
  "number": "1.2.1",
  "title": "",
  "body": " The graph of . The curve is squeezed between the two exponentials and , approaching the first as and the second as .     s(t) = (t, (exp(t) - exp(-t))\/2)  ep(t) = (t, exp(t)\/2)  em(t) = (t, -exp(-t)\/2)        y=\\sinh x    y=\\frac12 e^{x}    y=-\\frac12 e^{-x}              "
},
{
  "id": "fig-skel-hyp-cosh-graph",
  "level": "2",
  "url": "sec-skel-hyp-graphs.html#fig-skel-hyp-cosh-graph",
  "type": "Figure",
  "number": "1.2.2",
  "title": "",
  "body": " The graph of . The curve is the sum of the two exponentials and , so it lies above both and has its minimum value at .     c(t) = (t, (exp(t) + exp(-t))\/2)  ep(t) = (t, exp(t)\/2)  em(t) = (t, exp(-t)\/2)         y=\\cosh x    y=\\frac12 e^{x}    y=\\frac12 e^{-x}    1               "
},
{
  "id": "sec-skel-hyp-identities",
  "level": "1",
  "url": "sec-skel-hyp-identities.html",
  "type": "Section",
  "number": "1.3",
  "title": "Identities and Other Hyperbolic Functions",
  "body": " Identities and Other Hyperbolic Functions  A similar identity to the trigonometric identity holds for the hyperbolic functions:   As you already know, any point on the circumference of the unit circle can be described in terms of sine and cosine of an angle , i.e. and , which results in the trigonometric identity . Mark this on the circle in .   The unit circle . Mark a point on it, and draw the right triangle with legs and and hypotenuse .     circ(t) = (cos(t), sin(t))               Similarly, any point on the right branch of the hyperbola can be represented as and , where . This follows directly from identity , i.e. . Mark this on the hyperbola in .   The hyperbola . Mark a point on the right branch, and draw the segments from the origin to and to the vertex.     hr(t) = ((exp(t) + exp(-t))\/2, (exp(t) - exp(-t))\/2)  hl(t) = (-(exp(t) + exp(-t))\/2, (exp(t) - exp(-t))\/2)                  Parametrizing the Left Branch   Both branches of appear in , but the parametrization traces only the right one, since for every . How would you parametrize the left branch, where ?   Your answer and reasoning.      Blank workspace for a handwritten answer.      The identity is unaffected if you change the sign of the first coordinate.     True or False   The parametrization , , , also traces the left branch of .   True or false? Your answer and reasoning.      Blank workspace for a handwritten answer.      As you might have guessed, the rest of the hyperbolic functions are defined as follows.   "
},
{
  "id": "fig-skel-hyp-circle-grid",
  "level": "2",
  "url": "sec-skel-hyp-identities.html#fig-skel-hyp-circle-grid",
  "type": "Figure",
  "number": "1.3.1",
  "title": "",
  "body": " The unit circle . Mark a point on it, and draw the right triangle with legs and and hypotenuse .     circ(t) = (cos(t), sin(t))              "
},
{
  "id": "fig-skel-hyp-hyperbola-grid",
  "level": "2",
  "url": "sec-skel-hyp-identities.html#fig-skel-hyp-hyperbola-grid",
  "type": "Figure",
  "number": "1.3.2",
  "title": "",
  "body": " The hyperbola . Mark a point on the right branch, and draw the segments from the origin to and to the vertex.     hr(t) = ((exp(t) + exp(-t))\/2, (exp(t) - exp(-t))\/2)  hl(t) = (-(exp(t) + exp(-t))\/2, (exp(t) - exp(-t))\/2)                "
},
{
  "id": "skel-checkpoint-hyp-left-branch",
  "level": "2",
  "url": "sec-skel-hyp-identities.html#skel-checkpoint-hyp-left-branch",
  "type": "Checkpoint",
  "number": "1.3.3",
  "title": "Parametrizing the Left Branch.",
  "body": " Parametrizing the Left Branch   Both branches of appear in , but the parametrization traces only the right one, since for every . How would you parametrize the left branch, where ?   Your answer and reasoning.      Blank workspace for a handwritten answer.      The identity is unaffected if you change the sign of the first coordinate.   "
},
{
  "id": "skel-checkpoint-hyp-left-branch-downward",
  "level": "2",
  "url": "sec-skel-hyp-identities.html#skel-checkpoint-hyp-left-branch-downward",
  "type": "Checkpoint",
  "number": "1.3.4",
  "title": "True or False.",
  "body": " True or False   The parametrization , , , also traces the left branch of .   True or false? Your answer and reasoning.      Blank workspace for a handwritten answer.     "
},
{
  "id": "sec-skel-hyp-identity-list",
  "level": "1",
  "url": "sec-skel-hyp-identity-list.html",
  "type": "Section",
  "number": "1.4",
  "title": "Hyperbolic Identities",
  "body": " Hyperbolic Identities  Below are some identities that you may find useful in some problems, however, you are not expected to memorize them. We will prove some of them as an exercise later. Each hyperbolic identity is listed next to the trigonometric identity it resembles.   Hyperbolic identities and their trigonometric counterparts.    Hyperbolic  Trigonometric                             Notice the pattern: each hyperbolic identity is its trigonometric counterpart with the sign changed wherever two sines (or two tangents) are multiplied together.   Computing   Show that the inverse hyperbolic cosine can be written in terms of the natural logarithm as    Solution. (Restrict to so that it is one-to-one, set , and solve for .)     Blank workspace for a handwritten solution.       An integral via a hyperbolic substitution   Use hyperbolic functions to calculate the integral  Hint: Similar to , we have .   Solution.      Blank workspace for a handwritten solution.      "
},
{
  "id": "skel-table-hyp-trig-identities",
  "level": "2",
  "url": "sec-skel-hyp-identity-list.html#skel-table-hyp-trig-identities",
  "type": "Table",
  "number": "1.4.1",
  "title": "Hyperbolic identities and their trigonometric counterparts.",
  "body": " Hyperbolic identities and their trigonometric counterparts.    Hyperbolic  Trigonometric                            "
},
{
  "id": "example-skel-hyp-arccosh",
  "level": "2",
  "url": "sec-skel-hyp-identity-list.html#example-skel-hyp-arccosh",
  "type": "Example",
  "number": "1.4.2",
  "title": "Computing <span class=\"process-math\">\\(\\cosh^{-1}(x)\\)<\/span>.",
  "body": " Computing   Show that the inverse hyperbolic cosine can be written in terms of the natural logarithm as    Solution. (Restrict to so that it is one-to-one, set , and solve for .)     Blank workspace for a handwritten solution.     "
},
{
  "id": "example-skel-hyp-integral",
  "level": "2",
  "url": "sec-skel-hyp-identity-list.html#example-skel-hyp-integral",
  "type": "Example",
  "number": "1.4.3",
  "title": "An integral via a hyperbolic substitution.",
  "body": " An integral via a hyperbolic substitution   Use hyperbolic functions to calculate the integral  Hint: Similar to , we have .   Solution.      Blank workspace for a handwritten solution.     "
},
{
  "id": "subsec-skel-hyp-catenary",
  "level": "1",
  "url": "subsec-skel-hyp-catenary.html",
  "type": "Subsection",
  "number": "1.5.1",
  "title": "*Hanging Cables and the Catenary",
  "body": " *Hanging Cables and the Catenary   Starred section. This one is for the interested reader. It will not be examined.  If a heavy flexible cable (such as a telephone line, a power line, or a chain) hangs freely from two supports, it settles into a curve called a catenary . Contrary to a common guess, this curve is not a parabola; it is the graph of a hyperbolic cosine, where is measured horizontally from the lowest point of the cable, so that the -axis is the axis of symmetry and the lowest point sits at height . Sliding the curve up or down, as in , only changes where we draw the -axis.  The shape comes out of a balance of forces. Look at the piece of cable running from the lowest point to a point where the cable makes an angle with the horizontal, and let be the arc length of that piece. Three forces act on it: the tension at the lowest point, which is horizontal; the tension along the cable at the other end; and the weight of the piece, where is the mass per unit length; see . Balancing the horizontal and the vertical components gives    The three forces on the piece of cable of arc length running from the lowest point of the cable to a point where the cable makes an angle with the horizontal. The lowest point sits at height , and the supports are a distance apart. (After Fig. 1 of Behroozi, cited below.)     c(x) = (exp(x) + exp(-x))\/2  P = (1.1, 1.6685)        \\theta   T  \\lambda g s  T_0     a   s    b                 The quantity has units of length, and dividing the second equation by the first eliminates and leaves . Since the cable makes the angle with the horizontal, is its slope, so Now use the arc length element and separate the variables: where the constant of integration vanishes because at .  Solving for gives , and therefore One last integration, together with , produces the catenary equation .  Two things are worth noticing. First, is a pure scale factor: written as , the equation shows that every catenary is a scaled copy of the single curve , in exactly the same way that every circle is a scaled copy of the unit circle; shows four of them. Second, is fixed by the cable itself. If the cable has half-length and its two supports are a distance apart, then putting at in gives which determines (numerically) from the two lengths. Since , a cable pulled tight has a large and hangs almost flat, while a slack one has a small and sags sharply.   The catenaries for . Each curve meets the -axis at its own value of , and all four are scaled copies of the single curve . (After Fig. 2 of Behroozi, cited below.)     ca(x) = 0.5*(exp(x\/0.5) + exp(-x\/0.5))\/2  cb(x) = (exp(x) + exp(-x))\/2  cc(x) = 2*(exp(x\/2) + exp(-x\/2))\/2  cd(x) = 4*(exp(x\/4) + exp(-x\/4))\/2             a=0.5    a=1    a=2    a=4                A worked example of a hanging cable, in which we find the slope of the cable and the angle at which it meets its pole, appears in .  The derivation above follows F. Behroozi, In Praise of the Catenary , The Physics Teacher  56 , 214 217 (2018), which also discusses the sense in which all catenaries are similar to one another and suggests simple classroom demonstrations.  "
},
{
  "id": "subsec-skel-hyp-catenary-3",
  "level": "2",
  "url": "subsec-skel-hyp-catenary.html#subsec-skel-hyp-catenary-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "catenary "
},
{
  "id": "fig-skel-hyp-catenary-forces",
  "level": "2",
  "url": "subsec-skel-hyp-catenary.html#fig-skel-hyp-catenary-forces",
  "type": "Figure",
  "number": "1.5.1",
  "title": "",
  "body": " The three forces on the piece of cable of arc length running from the lowest point of the cable to a point where the cable makes an angle with the horizontal. The lowest point sits at height , and the supports are a distance apart. (After Fig. 1 of Behroozi, cited below.)     c(x) = (exp(x) + exp(-x))\/2  P = (1.1, 1.6685)        \\theta   T  \\lambda g s  T_0     a   s    b                "
},
{
  "id": "fig-skel-hyp-catenary-family",
  "level": "2",
  "url": "subsec-skel-hyp-catenary.html#fig-skel-hyp-catenary-family",
  "type": "Figure",
  "number": "1.5.2",
  "title": "",
  "body": " The catenaries for . Each curve meets the -axis at its own value of , and all four are scaled copies of the single curve . (After Fig. 2 of Behroozi, cited below.)     ca(x) = 0.5*(exp(x\/0.5) + exp(-x\/0.5))\/2  cb(x) = (exp(x) + exp(-x))\/2  cc(x) = 2*(exp(x\/2) + exp(-x\/2))\/2  cd(x) = 4*(exp(x\/4) + exp(-x\/4))\/2             a=0.5    a=1    a=2    a=4               "
},
{
  "id": "subsec-skel-hyp-catenary-11",
  "level": "2",
  "url": "subsec-skel-hyp-catenary.html#subsec-skel-hyp-catenary-11",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "56 "
},
{
  "id": "subsec-skel-hyp-celestial",
  "level": "1",
  "url": "subsec-skel-hyp-celestial.html",
  "type": "Subsection",
  "number": "1.5.2",
  "title": "Celestial Mechanics",
  "body": " Celestial Mechanics  If a comet has enough speed, it can escape the gravitational pull of the sun, in which case one possible trajectory is a hyperbolic trajectory. The comet 2I\/Borisov , discovered in 2019, is the first comet known to have come from outside our solar system. It was moving too fast for the sun to capture it, so its path is a hyperbola rather than an ellipse: it swung around the sun once and is now on its way back out. See .   The interstellar comet 2I\/Borisov, photographed by the Hubble Space Telescope in 2019. Because its speed exceeds the escape speed of the sun, its trajectory is a hyperbola and it passes through the solar system only once. (Image: NASA, ESA and D. Jewitt (UCLA).)   A fuzzy blue comet with a bright core and a broad tail sweeping to the upper right, against a black background.    "
},
{
  "id": "fig-skel-hyp-comet-borisov",
  "level": "2",
  "url": "subsec-skel-hyp-celestial.html#fig-skel-hyp-comet-borisov",
  "type": "Figure",
  "number": "1.5.3",
  "title": "",
  "body": " The interstellar comet 2I\/Borisov, photographed by the Hubble Space Telescope in 2019. Because its speed exceeds the escape speed of the sun, its trajectory is a hyperbola and it passes through the solar system only once. (Image: NASA, ESA and D. Jewitt (UCLA).)   A fuzzy blue comet with a bright core and a broad tail sweeping to the upper right, against a black background.   "
},
{
  "id": "subsec-skel-hyp-gateway-arch",
  "level": "1",
  "url": "subsec-skel-hyp-gateway-arch.html",
  "type": "Subsection",
  "number": "1.5.3",
  "title": "The Gateway Arch",
  "body": " The Gateway Arch   The Gateway Arch in St. Louis, Missouri (designed in 1963 and completed in 1965) is a catenary turned upside down: flipping the curve converts the tension carried by a hanging chain into pure compression, which is what masonry and steel carry best. The geometric form of the gateway was set by Hannskari Bandel (structural engineer) and was expressed in the blueprints by the equation where , , and are constants. The arch is slightly flattened compared with a uniform hanging chain, because it is thicker at the base than at the top. It stands 630 feet tall and 630 feet wide at the base; the National Park Service describes its construction and its geometry at Gateway Arch National Park . See .   The Gateway Arch in St. Louis, Missouri. Its centerline follows the curve , an upside-down catenary. (Photograph by John Margolies, 1988; John Margolies Roadside America photograph archive, Library of Congress, Prints and Photographs Division.)   The stainless steel Gateway Arch rising from a line of trees against a clear blue sky, curving up to a rounded peak and back down.    "
},
{
  "id": "subsec-skel-hyp-gateway-arch-2",
  "level": "2",
  "url": "subsec-skel-hyp-gateway-arch.html#subsec-skel-hyp-gateway-arch-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "The Gateway Arch in St. Louis, Missouri "
},
{
  "id": "fig-skel-hyp-gateway-arch",
  "level": "2",
  "url": "subsec-skel-hyp-gateway-arch.html#fig-skel-hyp-gateway-arch",
  "type": "Figure",
  "number": "1.5.4",
  "title": "",
  "body": " The Gateway Arch in St. Louis, Missouri. Its centerline follows the curve , an upside-down catenary. (Photograph by John Margolies, 1988; John Margolies Roadside America photograph archive, Library of Congress, Prints and Photographs Division.)   The stainless steel Gateway Arch rising from a line of trees against a clear blue sky, curving up to a rounded peak and back down.   "
},
{
  "id": "sec-skel-hyp-more-examples",
  "level": "1",
  "url": "sec-skel-hyp-more-examples.html",
  "type": "Section",
  "number": "1.6",
  "title": "Further Examples",
  "body": " Further Examples   A hanging telephone line   A telephone line hangs between two poles m apart in the shape of the catenary , where and are measured in meters.   Find the slope of this curve where it meets the right pole.    Find the angle between the line and the pole.      Solution. (A sketch of the line between the poles at and may help.)     Blank workspace for a handwritten solution and sketch.       Rewriting   Consider the function .   Express as a fraction of two polynomials.    Calculate .      Solution.      Blank workspace for a handwritten solution.       A double-angle identity   Prove that .   Proof (start from the definitions).      Blank workspace for a handwritten proof.       Solving a hyperbolic equation   Consider the equation and solve for .   Solution.      Blank workspace for a handwritten solution.      "
},
{
  "id": "example-skel-hyp-catenary",
  "level": "2",
  "url": "sec-skel-hyp-more-examples.html#example-skel-hyp-catenary",
  "type": "Example",
  "number": "1.6.1",
  "title": "A hanging telephone line.",
  "body": " A hanging telephone line   A telephone line hangs between two poles m apart in the shape of the catenary , where and are measured in meters.   Find the slope of this curve where it meets the right pole.    Find the angle between the line and the pole.      Solution. (A sketch of the line between the poles at and may help.)     Blank workspace for a handwritten solution and sketch.     "
},
{
  "id": "example-skel-hyp-sinh-ln",
  "level": "2",
  "url": "sec-skel-hyp-more-examples.html#example-skel-hyp-sinh-ln",
  "type": "Example",
  "number": "1.6.2",
  "title": "Rewriting <span class=\"process-math\">\\(\\sinh(\\ln(x))\\)<\/span>.",
  "body": " Rewriting   Consider the function .   Express as a fraction of two polynomials.    Calculate .      Solution.      Blank workspace for a handwritten solution.     "
},
{
  "id": "example-skel-hyp-double-angle",
  "level": "2",
  "url": "sec-skel-hyp-more-examples.html#example-skel-hyp-double-angle",
  "type": "Example",
  "number": "1.6.3",
  "title": "A double-angle identity.",
  "body": " A double-angle identity   Prove that .   Proof (start from the definitions).      Blank workspace for a handwritten proof.     "
},
{
  "id": "example-skel-hyp-equation",
  "level": "2",
  "url": "sec-skel-hyp-more-examples.html#example-skel-hyp-equation",
  "type": "Example",
  "number": "1.6.4",
  "title": "Solving a hyperbolic equation.",
  "body": " Solving a hyperbolic equation   Consider the equation and solve for .   Solution.      Blank workspace for a handwritten solution.     "
},
{
  "id": "subsec-skel-series-definitions",
  "level": "1",
  "url": "subsec-skel-series-definitions.html",
  "type": "Subsection",
  "number": "2.1.1",
  "title": "Definitions",
  "body": " Definitions   Sequence   A sequence is a list of numbers, . An infinite sequence of numbers is a function whose domain is the set of positive integers.     A Sequence of Halves   The numbers form an infinite sequence; its th term is .     Infinite Series   The sum of the numbers in an infinite sequence , i.e. , is called an infinite series . Here is the th term of the series.     An Infinite Series with a Finite Sum   Infinite sequences can have finite sums. Consider the sum of the sequence from , i.e. .  It is most convenient to evaluate the result of this sum geometrically. Draw a square of side one in the space below. Shade half of it, then half of what is left, then half of what is left after that, and keep going. Label the pieces , , , . What is the total shaded area, and therefore what is the sum?     Blank space in which to draw a unit square subdivided into rectangles of area one half, one fourth, one eighth, one sixteenth, and so on.      "
},
{
  "id": "def-skel-sequence",
  "level": "2",
  "url": "subsec-skel-series-definitions.html#def-skel-sequence",
  "type": "Definition",
  "number": "2.1.1",
  "title": "Sequence.",
  "body": " Sequence   A sequence is a list of numbers, . An infinite sequence of numbers is a function whose domain is the set of positive integers.   "
},
{
  "id": "example-skel-series-halving-sequence",
  "level": "2",
  "url": "subsec-skel-series-definitions.html#example-skel-series-halving-sequence",
  "type": "Example",
  "number": "2.1.2",
  "title": "A Sequence of Halves.",
  "body": " A Sequence of Halves   The numbers form an infinite sequence; its th term is .   "
},
{
  "id": "def-skel-infinite-series",
  "level": "2",
  "url": "subsec-skel-series-definitions.html#def-skel-infinite-series",
  "type": "Definition",
  "number": "2.1.3",
  "title": "Infinite Series.",
  "body": " Infinite Series   The sum of the numbers in an infinite sequence , i.e. , is called an infinite series . Here is the th term of the series.   "
},
{
  "id": "example-skel-series-halving-series",
  "level": "2",
  "url": "subsec-skel-series-definitions.html#example-skel-series-halving-series",
  "type": "Example",
  "number": "2.1.4",
  "title": "An Infinite Series with a Finite Sum.",
  "body": " An Infinite Series with a Finite Sum   Infinite sequences can have finite sums. Consider the sum of the sequence from , i.e. .  It is most convenient to evaluate the result of this sum geometrically. Draw a square of side one in the space below. Shade half of it, then half of what is left, then half of what is left after that, and keep going. Label the pieces , , , . What is the total shaded area, and therefore what is the sum?     Blank space in which to draw a unit square subdivided into rectangles of area one half, one fourth, one eighth, one sixteenth, and so on.     "
},
{
  "id": "subsec-skel-series-partial-sums",
  "level": "1",
  "url": "subsec-skel-series-partial-sums.html",
  "type": "Subsection",
  "number": "2.1.2",
  "title": "Partial Sums",
  "body": " Partial Sums  Consider again the infinite sequence . Let us denote the sum of the first terms in this sequence by , which are known as partial sums . Can we find a pattern in the sequence of partial sums?  Write out , , and , each one both as a fraction and in the form . Then guess a closed formula for .     Blank box with rows labelled s sub 1, s sub 2, s sub 3, and s sub n, for computing the partial sums by hand.    Now use your formula for to compute the infinite series, by taking the limit of the partial sum as . Compare the answer with the one you found geometrically from the square.     Blank workspace for taking the limit of the partial sums by hand.    In the example above, the sequence of partial sums converged to a number. In general, if the sequence of the partial sums converges to a number, we say that the series converges , otherwise we say that the series diverges .  "
},
{
  "id": "subsec-skel-series-partial-sums-2",
  "level": "2",
  "url": "subsec-skel-series-partial-sums.html#subsec-skel-series-partial-sums-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "partial sums "
},
{
  "id": "subsec-skel-series-partial-sums-7",
  "level": "2",
  "url": "subsec-skel-series-partial-sums.html#subsec-skel-series-partial-sums-7",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "converges diverges "
},
{
  "id": "subsec-skel-series-geometric",
  "level": "1",
  "url": "subsec-skel-series-geometric.html",
  "type": "Subsection",
  "number": "2.1.3",
  "title": "Geometric Series",
  "body": " Geometric Series  An important example of infinite series is the geometric series. The geometric series is of the form where are real numbers and . Note that we can re-write the series as .  Let us compute the partial sum for the geometric series, so that   Multiply by , subtract the result from , and solve for . Almost every term should cancel.     Blank box with rows labelled r times s sub n, s sub n minus r times s sub n, and s sub n, for deriving the partial sum of a geometric series.    Next, take the limit of your partial sum as . Treat the cases , , and separately, and in each case say what does.     Blank box with three rows labelled absolute value of r less than one, greater than one, and r equals one, for the three cases of the geometric series.     What Happens When ?   We have now handled , , and , but one case is still missing: . Write out the partial sums of the series for . Does the sequence of partial sums approach a single number as ? What does that tell you about the series?   Your answer and reasoning.      Blank workspace for a handwritten answer.      The partial sums do not grow without bound here, the way they do when . Look instead at whether they settle down to one value.    Putting all of the cases together, we can say that if , the geometric series is divergent.   Summary  The geometric series converges to if , i.e. and diverges if .   Next, as an application of the geometric series, we will go through the following example, which is from our textbook.   A bouncing ball   You drop a ball from meters above a flat surface. Each time the ball hits the surface after falling a distance , it rebounds a distance , where is positive but less than 1. Find the total distance the ball travels up and down.   Solution. (Use to write the total distance as an infinite series, then match it against . Watch the first drop: it is travelled only once.)     Blank workspace for a handwritten solution.       The ball falls a distance , then rises and falls a distance , then , and so on, so the total distance travelled is .     b0(t) = (0.55 + 0.55*t, 4.0*(1 - t^2))  b1(t) = (1.10 + 0.9*t, 2.4*(4*t*(1 - t)))  b2(t) = (2.00 + 0.7*t, 1.44*(4*t*(1 - t)))  b3(t) = (2.70 + 0.55*t, 0.864*(4*t*(1 - t)))  b4(t) = (3.25 + 0.42*t, 0.5184*(4*t*(1 - t)))               a    ar    ar^2    ar^3                "
},
{
  "id": "subsec-skel-series-geometric-2",
  "level": "2",
  "url": "subsec-skel-series-geometric.html#subsec-skel-series-geometric-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "geometric series "
},
{
  "id": "skel-checkpoint-series-geometric-r-negative-one",
  "level": "2",
  "url": "subsec-skel-series-geometric.html#skel-checkpoint-series-geometric-r-negative-one",
  "type": "Checkpoint",
  "number": "2.1.5",
  "title": "What Happens When <span class=\"process-math\">\\(r = -1\\text{?}\\)<\/span>",
  "body": " What Happens When ?   We have now handled , , and , but one case is still missing: . Write out the partial sums of the series for . Does the sequence of partial sums approach a single number as ? What does that tell you about the series?   Your answer and reasoning.      Blank workspace for a handwritten answer.      The partial sums do not grow without bound here, the way they do when . Look instead at whether they settle down to one value.   "
},
{
  "id": "example-skel-series-ball",
  "level": "2",
  "url": "subsec-skel-series-geometric.html#example-skel-series-ball",
  "type": "Example",
  "number": "2.1.6",
  "title": "A bouncing ball.",
  "body": " A bouncing ball   You drop a ball from meters above a flat surface. Each time the ball hits the surface after falling a distance , it rebounds a distance , where is positive but less than 1. Find the total distance the ball travels up and down.   Solution. (Use to write the total distance as an infinite series, then match it against . Watch the first drop: it is travelled only once.)     Blank workspace for a handwritten solution.     "
},
{
  "id": "fig-skel-series-ball",
  "level": "2",
  "url": "subsec-skel-series-geometric.html#fig-skel-series-ball",
  "type": "Figure",
  "number": "2.1.7",
  "title": "",
  "body": " The ball falls a distance , then rises and falls a distance , then , and so on, so the total distance travelled is .     b0(t) = (0.55 + 0.55*t, 4.0*(1 - t^2))  b1(t) = (1.10 + 0.9*t, 2.4*(4*t*(1 - t)))  b2(t) = (2.00 + 0.7*t, 1.44*(4*t*(1 - t)))  b3(t) = (2.70 + 0.55*t, 0.864*(4*t*(1 - t)))  b4(t) = (3.25 + 0.42*t, 0.5184*(4*t*(1 - t)))               a    ar    ar^2    ar^3               "
},
{
  "id": "subsec-skel-series-nth-term",
  "level": "1",
  "url": "subsec-skel-series-nth-term.html",
  "type": "Subsection",
  "number": "2.1.4",
  "title": "The <span class=\"process-math\">\\(n\\)<\/span>th Term Test",
  "body": " The th Term Test    If converges, then .     Important note: If , we cannot conclude that converges. See parts D and E in the example below. Also see .  The following test is a consequence of the above theorem.   The th Term Test  If does not exist or , then diverges.    Testing series for convergence   Determine whether the series is convergent or divergent. If it is convergent, find its sum.                              Solution.      Blank box divided into five rows labelled A through E, for testing each of the five series by hand.      "
},
{
  "id": "thm-skel-series-nth-term",
  "level": "2",
  "url": "subsec-skel-series-nth-term.html#thm-skel-series-nth-term",
  "type": "Theorem",
  "number": "2.1.8",
  "title": "",
  "body": "  If converges, then .   "
},
{
  "id": "subsec-skel-series-nth-term-3",
  "level": "2",
  "url": "subsec-skel-series-nth-term.html#subsec-skel-series-nth-term-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Important note: "
},
{
  "id": "example-skel-series-convergence",
  "level": "2",
  "url": "subsec-skel-series-nth-term.html#example-skel-series-convergence",
  "type": "Example",
  "number": "2.1.9",
  "title": "Testing series for convergence.",
  "body": " Testing series for convergence   Determine whether the series is convergent or divergent. If it is convergent, find its sum.                              Solution.      Blank box divided into five rows labelled A through E, for testing each of the five series by hand.     "
},
{
  "id": "subsec-skel-series-combining",
  "level": "1",
  "url": "subsec-skel-series-combining.html",
  "type": "Subsection",
  "number": "2.1.5",
  "title": "Combining Series",
  "body": " Combining Series    If and are convergent series, then    Sum Rule:       Difference Rule:       Constant Multiple Rule:  (Any number ).        Using the difference rule   Evaluate .   Solution. (You have already summed both of these series in this section: one in and the other in part D of .)     Blank workspace for a handwritten solution.       A telescoping series with logarithms   Evaluate , if it converges and if it diverges, show that it does.   Solution.      Blank workspace for a handwritten solution.      "
},
{
  "id": "thm-skel-series-combining",
  "level": "2",
  "url": "subsec-skel-series-combining.html#thm-skel-series-combining",
  "type": "Theorem",
  "number": "2.1.10",
  "title": "",
  "body": "  If and are convergent series, then    Sum Rule:       Difference Rule:       Constant Multiple Rule:  (Any number ).      "
},
{
  "id": "example-skel-series-difference",
  "level": "2",
  "url": "subsec-skel-series-combining.html#example-skel-series-difference",
  "type": "Example",
  "number": "2.1.11",
  "title": "Using the difference rule.",
  "body": " Using the difference rule   Evaluate .   Solution. (You have already summed both of these series in this section: one in and the other in part D of .)     Blank workspace for a handwritten solution.     "
},
{
  "id": "example-skel-series-telescoping-ln",
  "level": "2",
  "url": "subsec-skel-series-combining.html#example-skel-series-telescoping-ln",
  "type": "Example",
  "number": "2.1.12",
  "title": "A telescoping series with logarithms.",
  "body": " A telescoping series with logarithms   Evaluate , if it converges and if it diverges, show that it does.   Solution.      Blank workspace for a handwritten solution.     "
},
{
  "id": "subsec-skel-taylor-definitions",
  "level": "1",
  "url": "subsec-skel-taylor-definitions.html",
  "type": "Subsection",
  "number": "2.2.1",
  "title": "Definitions of Taylor Series, Maclaurin Series, and Taylor Polynomials",
  "body": " Definitions of Taylor Series, Maclaurin Series, and Taylor Polynomials  In this section we will answer the following question:    If all we know about a function is information at , i.e. , how can we approximate with a polynomial ?     These are skeletal notes: the definitions and problem statements are given, and blank boxes are left wherever a derivation or a solution belongs, so that you can fill them in by hand.   Throughout, let be a function with derivatives of all orders throughout some interval containing as an interior point.  Before stating the definitions, let us see where the coefficients of such a polynomial have to come from. Suppose the only things we know about are its readings at : the value , the slope , the second derivative , and so on. We look for a polynomial written in terms of , and we pin down the unknown coefficients by requiring to agree with at in as many derivatives as it has coefficients. Writing it in terms of rather than is what makes this manageable: every term after the first vanishes at .  Work out the first few coefficients. In each row, differentiate the polynomial as many times as it has coefficients, evaluate at , and match against .     Blank box in three rows, for finding the coefficients of the linear, quadratic, and cubic approximations.    Notice what should not have happened: and should come out the same every time. Each new condition is the first one in which the next coefficient appears, so it determines that coefficient and leaves the earlier ones untouched. That is why is the tangent line with a single new term added to it, rather than a fresh approximation built from scratch. The pattern in the denominators should now be visible:   One computation settles every coefficient at once. Differentiate exactly times and evaluate at . Say what happens to the terms of degree below , to those of degree above , and to the term itself; then impose and solve for .     Blank box in two rows, for the kth derivative of the polynomial at a and the resulting coefficient.    So there is nothing to choose. Once we ask a polynomial to match and its first derivatives at , its coefficients are determined, and they are the numbers . Reading as and as , the first coefficient fits the same formula. Letting grow without bound leads to the following definitions.   Taylor Series   The Taylor series generated by at is      Taylor Polynomial of Order   The Taylor polynomial of order generated by at is the polynomial      Maclaurin Series  The centre is common enough to have its own name. The Taylor series generated by at is known as the Maclaurin series generated by , which is     Approximating near   Write down the Taylor polynomials of orders , , and generated by at .   Solution. Every derivative of is again, so the coefficients of are easy. Check your answers against .     Blank box with rows labelled p sub 1 of x, p sub 2 of x, and p sub 3 of x, for the first three Taylor polynomials of e to the x.       The function together with the Taylor polynomials , , and at . Near each polynomial hugs the curve more closely than the one before it.     f(t) = (t, exp(t))  p1(t) = (t, 1 + t)  p2(t) = (t, 1 + t + t^2\/2)  p3(t) = (t, 1 + t + t^2\/2 + t^3\/6)         f(x)=e^{x}    p_1(x)    p_2(x)    p_3(x)                   The same idea, animated. Each new term of the Taylor polynomial is grown in one at a time, so you can watch peel away from the previous approximation and settle closer to .      puts all of this on one screen for . The centre slider is the of the definitions: left at it builds the Maclaurin polynomials, and moved anywhere else it rebuilds the same construction at a new point, where again touches the curve. The order slider is the of , and stepping it up adds exactly one term, . That term vanishes at , which is why raising the order changes the shape of the polynomial everywhere else but never moves it off the point .  The green band in the figure is worth watching on its own. It marks the interval on which stays within of , and it widens with every term: about for , about for , and wider than the picture by . So the Taylor polynomials do not merely improve at the centre; the region where they are usable grows. Whether that region eventually covers everything, and how large the error is at a given , are the questions of the next section.  "
},
{
  "id": "def-skel-taylor-series",
  "level": "2",
  "url": "subsec-skel-taylor-definitions.html#def-skel-taylor-series",
  "type": "Definition",
  "number": "2.2.1",
  "title": "Taylor Series.",
  "body": " Taylor Series   The Taylor series generated by at is    "
},
{
  "id": "def-skel-taylor-polynomial",
  "level": "2",
  "url": "subsec-skel-taylor-definitions.html#def-skel-taylor-polynomial",
  "type": "Definition",
  "number": "2.2.2",
  "title": "Taylor Polynomial of Order <span class=\"process-math\">\\(n\\)<\/span>.",
  "body": " Taylor Polynomial of Order   The Taylor polynomial of order generated by at is the polynomial    "
},
{
  "id": "remark-skel-maclaurin-series",
  "level": "2",
  "url": "subsec-skel-taylor-definitions.html#remark-skel-maclaurin-series",
  "type": "Remark",
  "number": "2.2.3",
  "title": "Maclaurin Series.",
  "body": " Maclaurin Series  The centre is common enough to have its own name. The Taylor series generated by at is known as the Maclaurin series generated by , which is   "
},
{
  "id": "example-skel-taylor-exp",
  "level": "2",
  "url": "subsec-skel-taylor-definitions.html#example-skel-taylor-exp",
  "type": "Example",
  "number": "2.2.4",
  "title": "Approximating <span class=\"process-math\">\\(e^x\\)<\/span> near <span class=\"process-math\">\\(x = 0\\)<\/span>.",
  "body": " Approximating near   Write down the Taylor polynomials of orders , , and generated by at .   Solution. Every derivative of is again, so the coefficients of are easy. Check your answers against .     Blank box with rows labelled p sub 1 of x, p sub 2 of x, and p sub 3 of x, for the first three Taylor polynomials of e to the x.     "
},
{
  "id": "fig-skel-taylor-exp",
  "level": "2",
  "url": "subsec-skel-taylor-definitions.html#fig-skel-taylor-exp",
  "type": "Figure",
  "number": "2.2.5",
  "title": "",
  "body": " The function together with the Taylor polynomials , , and at . Near each polynomial hugs the curve more closely than the one before it.     f(t) = (t, exp(t))  p1(t) = (t, 1 + t)  p2(t) = (t, 1 + t + t^2\/2)  p3(t) = (t, 1 + t + t^2\/2 + t^3\/6)         f(x)=e^{x}    p_1(x)    p_2(x)    p_3(x)               "
},
{
  "id": "fig-skel-taylor-order-animation",
  "level": "2",
  "url": "subsec-skel-taylor-definitions.html#fig-skel-taylor-order-animation",
  "type": "Figure",
  "number": "2.2.6",
  "title": "",
  "body": " The same idea, animated. Each new term of the Taylor polynomial is grown in one at a time, so you can watch peel away from the previous approximation and settle closer to .   "
},
{
  "id": "subsec-skel-taylor-more-examples",
  "level": "1",
  "url": "subsec-skel-taylor-more-examples.html",
  "type": "Subsection",
  "number": "2.2.2",
  "title": "More Examples",
  "body": " More Examples   The Maclaurin series of   Consider the function .   Find the Taylor series generated by at . Note that this is the same as the Maclaurin series generated by .    Calculate the first four Taylor polynomials .    Plot the original function and the Taylor polynomials obtained in part B to confirm that the higher order polynomials provide a better approximation.      A. Differentiate repeatedly, evaluate at , find the pattern, then use .     Blank box with rows labelled derivatives, at x equals zero, pattern, and series, for finding the Maclaurin series of sine.     B. Keep the first four non-zero polynomials.     Blank box with rows labelled p sub 1, p sub 3, p sub 5, and p sub 7, for the first four non-zero Taylor polynomials of sine.     C. Check your polynomials against .     The function together with the Taylor polynomials at , where , , , and .     f(t) = (t, sin(t))  p1(t) = (t, t)  p3(t) = (t, t - t^3\/6)  p5(t) = (t, t - t^3\/6 + t^5\/120)  p7(t) = (t, t - t^3\/6 + t^5\/120 - t^7\/5040)          f(x)=\\sin x    p_1(x)    p_3(x)    p_5(x)    p_7(x)                   Consider the function .   Compute the Maclaurin series generated by . Express the result in sigma notation.    Find the interval of convergence for this series.        Blank box divided into two rows labelled A and B, for the Maclaurin series and its interval of convergence.      Write as a geometric series first.      Compute the Taylor series of at .     Blank workspace for a handwritten solution.      Either differentiate repeatedly at , or write in terms of and reduce to a geometric series.     A list of Taylor series  The Maclaurin series below are derived or used throughout this book, and the first four are the ones on the formula sheet of the exams. Each of them is a Taylor series centered at , so each can be obtained from by computing derivatives, as we did for and . Most of the time, though, it is faster to start from one of these and substitute, differentiate, integrate, or multiply: that is how the series for , , , and are found in this book.   A list of Taylor series: the Maclaurin series derived or used in this book.    Series  Interval of convergence  Where in the book          The geometric series, .  Replacing by , , or gives the series of , , and ; see .           Derived in .  Convergence proved in .           Derived in .  Divided by in .           The derivative of the series of .  Used, with and in place of , in Assignments 2 and 3 and in Review Problems #1.           Derived in Sample Past Exam 1; it is the odd part of the series of .           The derivative of the series of ; it is the even part of the series of .           Its Taylor polynomials, for and , are the subject of problems in Assignment 3 and Review Problems #1.           Obtained by integrating the series of in .  Evaluated at to approximate in .      Two more series in this book come from the table by substitution, and both converge on : , used in to approximate an integral, and , used in to evaluate one exactly.   "
},
{
  "id": "example-skel-taylor-sin",
  "level": "2",
  "url": "subsec-skel-taylor-more-examples.html#example-skel-taylor-sin",
  "type": "Example",
  "number": "2.2.7",
  "title": "The Maclaurin series of <span class=\"process-math\">\\(\\sin(x)\\)<\/span>.",
  "body": " The Maclaurin series of   Consider the function .   Find the Taylor series generated by at . Note that this is the same as the Maclaurin series generated by .    Calculate the first four Taylor polynomials .    Plot the original function and the Taylor polynomials obtained in part B to confirm that the higher order polynomials provide a better approximation.      A. Differentiate repeatedly, evaluate at , find the pattern, then use .     Blank box with rows labelled derivatives, at x equals zero, pattern, and series, for finding the Maclaurin series of sine.     B. Keep the first four non-zero polynomials.     Blank box with rows labelled p sub 1, p sub 3, p sub 5, and p sub 7, for the first four non-zero Taylor polynomials of sine.     C. Check your polynomials against .   "
},
{
  "id": "fig-skel-taylor-sin",
  "level": "2",
  "url": "subsec-skel-taylor-more-examples.html#fig-skel-taylor-sin",
  "type": "Figure",
  "number": "2.2.8",
  "title": "",
  "body": " The function together with the Taylor polynomials at , where , , , and .     f(t) = (t, sin(t))  p1(t) = (t, t)  p3(t) = (t, t - t^3\/6)  p5(t) = (t, t - t^3\/6 + t^5\/120)  p7(t) = (t, t - t^3\/6 + t^5\/120 - t^7\/5040)          f(x)=\\sin x    p_1(x)    p_3(x)    p_5(x)    p_7(x)                "
},
{
  "id": "exercise-skel-taylor-geometric",
  "level": "2",
  "url": "subsec-skel-taylor-more-examples.html#exercise-skel-taylor-geometric",
  "type": "Checkpoint",
  "number": "2.2.9",
  "title": "",
  "body": "  Consider the function .   Compute the Maclaurin series generated by . Express the result in sigma notation.    Find the interval of convergence for this series.        Blank box divided into two rows labelled A and B, for the Maclaurin series and its interval of convergence.      Write as a geometric series first.   "
},
{
  "id": "exercise-skel-taylor-shifted",
  "level": "2",
  "url": "subsec-skel-taylor-more-examples.html#exercise-skel-taylor-shifted",
  "type": "Checkpoint",
  "number": "2.2.10",
  "title": "",
  "body": "  Compute the Taylor series of at .     Blank workspace for a handwritten solution.      Either differentiate repeatedly at , or write in terms of and reduce to a geometric series.   "
},
{
  "id": "skel-table-taylor-series-list",
  "level": "2",
  "url": "subsec-skel-taylor-more-examples.html#skel-table-taylor-series-list",
  "type": "Table",
  "number": "2.2.11",
  "title": "A list of Taylor series: the Maclaurin series derived or used in this book.",
  "body": " A list of Taylor series: the Maclaurin series derived or used in this book.    Series  Interval of convergence  Where in the book          The geometric series, .  Replacing by , , or gives the series of , , and ; see .           Derived in .  Convergence proved in .           Derived in .  Divided by in .           The derivative of the series of .  Used, with and in place of , in Assignments 2 and 3 and in Review Problems #1.           Derived in Sample Past Exam 1; it is the odd part of the series of .           The derivative of the series of ; it is the even part of the series of .           Its Taylor polynomials, for and , are the subject of problems in Assignment 3 and Review Problems #1.           Obtained by integrating the series of in .  Evaluated at to approximate in .     "
},
{
  "id": "subsec-skel-taylor-formula",
  "level": "1",
  "url": "subsec-skel-taylor-formula.html",
  "type": "Subsection",
  "number": "2.3.1",
  "title": "Taylor’s Formula and The Remainder Estimation Theorem",
  "body": " Taylor's Formula and The Remainder Estimation Theorem   Taylor's Formula   Let be a function that has continuous derivatives on an open interval containing . Then for each and for each positive integer , there exists a number between and such that where and      Taylor's Formula: . The Taylor polynomial agrees with at ; away from , the vertical gap between them is the remainder .     a = 1  f(x) = 0.9 + 0.55*sin(1.15*(x - 0.4)) + 0.09*x  pn(x) = f(a) + 0.5778*(x - a) - 0.379*(x - a)^2  xt = 3.1         a     x      R_n(x)     f(x)    p_n(x)                For a visual representation of Taylor's formula, watch the animation in .    Taylor's Formula Animation.      Finding an upper bound for the error term without knowing the value of  Usually the value of is not explicitly known. However, we may manage to find an upper bound for the error term without knowing the exact value of . This is achieved by finding an upper bound for , where is between and , and then using this upper bound to estimate the error term.  This is the idea behind every error estimate in this section. It is used in to prove that the Taylor series of converges to for every , and in each of the three examples of .    The Remainder Estimation Theorem   Let be a function that has continuous derivatives on an open interval containing . Then for each and for each positive integer , there exists a number between and such that where is an upper bound for on the interval between and .    (Derive from .)     Blank workspace for deriving the remainder estimation theorem by hand.     You are not expected to know the proof of Taylor's formula itself , only to understand the statement and its implications. The proof is worked through in .  "
},
{
  "id": "thm-skel-taylor-formula",
  "level": "2",
  "url": "subsec-skel-taylor-formula.html#thm-skel-taylor-formula",
  "type": "Theorem",
  "number": "2.3.1",
  "title": "Taylor’s Formula.",
  "body": " Taylor's Formula   Let be a function that has continuous derivatives on an open interval containing . Then for each and for each positive integer , there exists a number between and such that where and    "
},
{
  "id": "fig-skel-taylor-formula",
  "level": "2",
  "url": "subsec-skel-taylor-formula.html#fig-skel-taylor-formula",
  "type": "Figure",
  "number": "2.3.2",
  "title": "",
  "body": " Taylor's Formula: . The Taylor polynomial agrees with at ; away from , the vertical gap between them is the remainder .     a = 1  f(x) = 0.9 + 0.55*sin(1.15*(x - 0.4)) + 0.09*x  pn(x) = f(a) + 0.5778*(x - a) - 0.379*(x - a)^2  xt = 3.1         a     x      R_n(x)     f(x)    p_n(x)               "
},
{
  "id": "fig-skel-vid-taylor-formula",
  "level": "2",
  "url": "subsec-skel-taylor-formula.html#fig-skel-vid-taylor-formula",
  "type": "Figure",
  "number": "2.3.3",
  "title": "",
  "body": " Taylor's Formula Animation.   "
},
{
  "id": "rmk-skel-error-upper-bound",
  "level": "2",
  "url": "subsec-skel-taylor-formula.html#rmk-skel-error-upper-bound",
  "type": "Remark",
  "number": "2.3.4",
  "title": "Finding an upper bound for the error term without knowing the value of <span class=\"process-math\">\\(c\\)<\/span>.",
  "body": " Finding an upper bound for the error term without knowing the value of  Usually the value of is not explicitly known. However, we may manage to find an upper bound for the error term without knowing the exact value of . This is achieved by finding an upper bound for , where is between and , and then using this upper bound to estimate the error term.  This is the idea behind every error estimate in this section. It is used in to prove that the Taylor series of converges to for every , and in each of the three examples of .  "
},
{
  "id": "thm-skel-remainder-theorem",
  "level": "2",
  "url": "subsec-skel-taylor-formula.html#thm-skel-remainder-theorem",
  "type": "Theorem",
  "number": "2.3.5",
  "title": "The Remainder Estimation Theorem.",
  "body": " The Remainder Estimation Theorem   Let be a function that has continuous derivatives on an open interval containing . Then for each and for each positive integer , there exists a number between and such that where is an upper bound for on the interval between and .   "
},
{
  "id": "subsec-skel-taylor-convergence",
  "level": "1",
  "url": "subsec-skel-taylor-convergence.html",
  "type": "Subsection",
  "number": "2.3.2",
  "title": "An example of a Taylor series that converges",
  "body": " An example of a Taylor series that converges  Consider the function . The Taylor series generated by at is and its remainder is   (Compute and .)     Blank box in two halves, for computing the Taylor series of e to the x at zero and its remainder.    (Show that converges to for every .)     Blank workspace for showing that the Taylor series of e to the x converges to e to the x for every real x.     Schematic graph of and its Taylor polynomials about .      f(x) = exp(x)  p1(x) = 1 + x  p2(x) = 1 + x + x^2\/2  p3(x) = 1 + x + x^2\/2 + x^3\/6  p4(x) = 1 + x + x^2\/2 + x^3\/6 + x^4\/24          f(x) = e^x      x \\gt 0     c    e^c \\mathrel{\\unicode{x3C}} e^x      x \\mathrel{\\unicode{x3C}} 0     c    e^c \\mathrel{\\unicode{x3C}} 1     e^x  p_4  p_3  p_2  p_1                      The animation in illustrates this convergence geometrically: as increases, the Taylor polynomials hug the graph of over a wider and wider interval, matching the fact that for every .    The Taylor polynomials of about converging to , followed by the remainder-theorem argument.     "
},
{
  "id": "fig-skel-exp-taylor",
  "level": "2",
  "url": "subsec-skel-taylor-convergence.html#fig-skel-exp-taylor",
  "type": "Figure",
  "number": "2.3.6",
  "title": "",
  "body": " Schematic graph of and its Taylor polynomials about .      f(x) = exp(x)  p1(x) = 1 + x  p2(x) = 1 + x + x^2\/2  p3(x) = 1 + x + x^2\/2 + x^3\/6  p4(x) = 1 + x + x^2\/2 + x^3\/6 + x^4\/24          f(x) = e^x      x \\gt 0     c    e^c \\mathrel{\\unicode{x3C}} e^x      x \\mathrel{\\unicode{x3C}} 0     c    e^c \\mathrel{\\unicode{x3C}} 1     e^x  p_4  p_3  p_2  p_1                     "
},
{
  "id": "fig-skel-exp-taylor-video",
  "level": "2",
  "url": "subsec-skel-taylor-convergence.html#fig-skel-exp-taylor-video",
  "type": "Figure",
  "number": "2.3.7",
  "title": "",
  "body": " The Taylor polynomials of about converging to , followed by the remainder-theorem argument.   "
},
{
  "id": "subsec-skel-taylor-error",
  "level": "1",
  "url": "subsec-skel-taylor-error.html",
  "type": "Subsection",
  "number": "2.3.3",
  "title": "The error in using a Taylor polynomial",
  "body": " The error in using a Taylor polynomial  Suppose we approximate by the Taylor polynomial of degree at . The error is , which is rearranged, and is given by . To bound it we need an upper bound for on the interval between and , as in . The three examples below carry out that step in three different settings.   Approximating using a Taylor polynomial   Approximate using the Taylor polynomial of degree 2 at . Find an upper bound for the error in this approximation.   Solution.      Blank box in three rows, labelled p sub 2 of x, bound on the remainder, and actual error.     shows the two graphs and the gap between them. The red curve is and the blue curve is the Taylor polynomial ; the vertical distance between the red and blue points is the error at . Check that it is smaller than the bound you found.     in red, its Taylor polynomial in blue, and the error at as the gap between the two points.        Given a desired error bound, find values of for which the approximation is guaranteed to be valid   Assume that we use the Taylor polynomial of degree 3 at to approximate . For approximately what values of can you replace by such a Taylor polynomial with an error of magnitude no greater than ?   Solution.      Blank box in three rows, for the Taylor polynomial and remainder, the bound on the remainder, and solving for the range of x.    The two interactives in and let you vary and watch the error change, and confirm that it stays below on the range you found.     in red and in blue. Drag the slider to see how the error changes with .       The error as a function of , staying below exactly on the range guaranteed by .        Finding the value of such that the error is less than a given tolerance   Find the smallest value of for which the polynomial approximation for is accurate to for values of in the interval .   Solution.      Blank box in three rows, for the bound on the remainder, the inequality to solve, and testing successive values of n.      The error of the degree approximation to on , against the tolerance .       "
},
{
  "id": "ex-skel-error-bound-exp",
  "level": "2",
  "url": "subsec-skel-taylor-error.html#ex-skel-error-bound-exp",
  "type": "Example",
  "number": "2.3.8",
  "title": "Approximating <span class=\"process-math\">\\(e^x\\)<\/span> using a Taylor polynomial.",
  "body": " Approximating using a Taylor polynomial   Approximate using the Taylor polynomial of degree 2 at . Find an upper bound for the error in this approximation.   Solution.      Blank box in three rows, labelled p sub 2 of x, bound on the remainder, and actual error.     shows the two graphs and the gap between them. The red curve is and the blue curve is the Taylor polynomial ; the vertical distance between the red and blue points is the error at . Check that it is smaller than the bound you found.     in red, its Taylor polynomial in blue, and the error at as the gap between the two points.      "
},
{
  "id": "ex-skel-error-bound-sin-range",
  "level": "2",
  "url": "subsec-skel-taylor-error.html#ex-skel-error-bound-sin-range",
  "type": "Example",
  "number": "2.3.10",
  "title": "Given a desired error bound, find values of <span class=\"process-math\">\\(x\\)<\/span> for which the approximation is guaranteed to be valid.",
  "body": " Given a desired error bound, find values of for which the approximation is guaranteed to be valid   Assume that we use the Taylor polynomial of degree 3 at to approximate . For approximately what values of can you replace by such a Taylor polynomial with an error of magnitude no greater than ?   Solution.      Blank box in three rows, for the Taylor polynomial and remainder, the bound on the remainder, and solving for the range of x.    The two interactives in and let you vary and watch the error change, and confirm that it stays below on the range you found.     in red and in blue. Drag the slider to see how the error changes with .       The error as a function of , staying below exactly on the range guaranteed by .      "
},
{
  "id": "ex-skel-error-bound-sin-degree",
  "level": "2",
  "url": "subsec-skel-taylor-error.html#ex-skel-error-bound-sin-degree",
  "type": "Example",
  "number": "2.3.13",
  "title": "Finding the value of <span class=\"process-math\">\\(n\\)<\/span> such that the error is less than a given tolerance.",
  "body": " Finding the value of such that the error is less than a given tolerance   Find the smallest value of for which the polynomial approximation for is accurate to for values of in the interval .   Solution.      Blank box in three rows, for the bound on the remainder, the inequality to solve, and testing successive values of n.      The error of the degree approximation to on , against the tolerance .      "
},
{
  "id": "subsec-skel-taylor-applications",
  "level": "1",
  "url": "subsec-skel-taylor-applications.html",
  "type": "Subsection",
  "number": "2.3.4",
  "title": "Applications of Taylor Series and Remainder Theorem",
  "body": " Applications of Taylor Series and Remainder Theorem   We begin with two uses of Taylor series that belong to single-variable calculus: computing limits of the indeterminate form , which along the way gives a proof of L'Hôpital's rule, and approximating definite integrals whose integrands have no elementary antiderivative.  The remaining three parts of this subsection are starred. Physicists often use Taylor series to approximate functions in order to simplify calculations. The first example is the kinetic energy of an object in relativistic mechanics. The second example is the approximation of the period of a pendulum. We will discuss the error in using these approximations and when it is valid to use them. Additionally, we will discuss how to use the Taylor series to estimate the value of in the last example.    Computing Limits and Integrals with Taylor Series  Taylor's formula replaces a function near a point by a polynomial plus a remainder whose size the Remainder Estimation Theorem controls. That is exactly what two problems from single-variable calculus call for: a limit of the indeterminate form , where numerator and denominator both vanish and the question is how fast , and a definite integral whose integrand has no elementary antiderivative.  We will use two Maclaurin series. The series of was found in : The series of is it comes from the geometric series : since , and for , integrating this from to term by term gives .   A limit by Taylor series   Compute    Solution.      Blank box in four rows: the numerator and denominator as series, the factoring and cancellation, the limit, and why the remaining terms vanish.       Proving L'Hôpital's rule with Taylor's formula   Let and have continuous second derivatives on an open interval containing , with and . Use Taylor's formula to prove L'Hôpital's rule:    Solution.      Blank box in four rows: Taylor's formula for f and for g, the quotient after cancelling the common factor, the limit as x tends to a, and the second equality.       Why the rule sometimes has to be applied several times  If as well, the quotient is again of the form and L'Hôpital's rule has to be applied again. Taylor's formula explains what is going on. Suppose and have continuous derivatives near , their first derivatives vanish at , and . Then Taylor's formula with gives because each remainder is at most a constant times . The limit is the ratio of the first nonzero Taylor coefficients, which is exactly what applications of L'Hôpital's rule compute. In the first nonzero coefficients were those of . Check that , with and , agrees with the limit you found.    A definite integral with no elementary antiderivative   The function has no elementary antiderivative, so the integral cannot be evaluated with the fundamental theorem of calculus. Use the Taylor polynomial of order of to approximate , bound the error with the Remainder Estimation Theorem, and find a value of that guarantees an error of at most .   Solution.      Blank box in four rows: the series with its remainder and the bound on the remainder, the integration from 0 to 1, the error bound, and the choice of n.       A non-elementary integral computed exactly   In , term-by-term integration produced a series that we could only estimate . Sometimes, however, the series produced by term-by-term integration is one we already recognize, and then the integral can be evaluated exactly , even though the integrand has no elementary antiderivative. Show that    Hint. Each power of has to be integrated against on . Use the following fact from Calculus II, proved by integration by parts Let . Then . For , integration by parts with and gives , since as . By induction, . : for every integer ,    Solution. Integrating an infinite series term by term over the unbounded interval needs a justification, and the Remainder Estimation Theorem supplies one. Let be the partial sum of the series for , a polynomial of degree . For every derivative satisfies . The Taylor polynomial of of degree has no term, so it equals , and the Remainder Estimation Theorem gives . Dividing by , . Multiplying by , integrating, and using with , the integral differs from the partial sum by at most . This bound tends to as , so the partial sums of the Leibniz series converge to the integral. Since they also converge to , the integral equals . A numerical evaluation of the integral gives , which agrees with . The bound also shows why the Leibniz series converges slowly: to guarantee an error below we need roughly terms.      Blank box in three rows: a series for the integrand, the term-by-term integration, and recognizing the resulting series.        *Approximating Relativistic Kinetic Energy   Starred section. This one is for the interested reader. It will not be examined.  In relativistic mechanics, the mass of an object moving with velocity is given by: where is the rest mass of the object and is the speed of light. Then the kinetic energy of an object of mass moving with velocity is:   In the case when , we can use the Taylor series to approximate the kinetic energy. In we will show that the kinetic energy can be approximated by the formula when . See for a comparison of the relativistic kinetic energy and its Newtonian approximation.   Relativistic versus Newtonian kinetic energy. The relativistic energy races toward a wall at the speed of light , while the Newtonian energy follows a gentle parabola; the two are approximately in agreement only when .      Krel(v) = 1\/sqrt(1 - v^2) - 1  Knewt(v) = v^2\/2               c  0    \\text{Relativistic}\\, K    \\text{Newtonian} \\,K     \\text{For}\\, v \\ll c: K_{\\text{rel}} \\approx K_{\\text{new}}                 Newtonian kinetic energy as an approximation to relativistic kinetic energy when   Show that the kinetic energy of an object moving with velocity can be approximated by the formula when .   Solution.      Blank workspace for approximating the relativistic kinetic energy when v is much smaller than c.    When , we can therefore approximate the kinetic energy as:      Estimating the error in using the Newtonian kinetic energy formula to approximate the relativistic kinetic energy   Assume that a car is moving with a velocity of ( miles per hour). Use the remainder's theorem to estimate the error in using the Newtonian kinetic energy formula to approximate the relativistic kinetic energy of the car. The speed of light is .   Solution.      Blank workspace for estimating the error in the Newtonian kinetic energy formula for the car.        *Small-Angle Approximation for a Pendulum   Starred section. This one is for the interested reader. It will not be examined.  We begin this section by briefly reviewing the forces acting on a simple pendulum and how the small-angle approximation allows us to treat its motion as simple harmonic motion.  The bob moves along the arc, so only the component of gravity tangent to that arc drives the motion. Resolving the weight into a component along the string ( , balanced by the string tension ) and a component tangent to the arc, as shown in , gives the restoring force   The minus sign indicates that the force always points back toward the equilibrium (straight-down) position. This is not Hooke's law: the force is proportional to , not to the displacement itself, so the motion is not exactly simple harmonic. Writing the arc displacement as , we would need to be proportional to that is, to for the motion to be simple harmonic.  The small-angle approximation bridges this gap. From the Taylor series when is small (in radians) the higher-order terms are negligible and . The restoring force then becomes which is Hooke's law with effective spring constant .  This is exactly what fixes the period. Newton's second law turns Hooke's law into the equation of motion Notice that the mass cancels. The equation says that is a function whose second derivative is a negative multiple of itself, and the functions with that property are the sines and cosines: writing , every solution has the form which you can verify by differentiating twice. The number is the angular frequency, and and repeat when increases by . So the motion repeats after a time with , giving   Thus, for small swings the pendulum behaves as a simple harmonic oscillator, with the period , which is independent of both the amplitude and the mass. Taylor's Remainder Theorem (see ) enables us to quantify how small must be for this approximation.   Forces on a simple pendulum. The weight resolves into a component along the string (balanced by the tension ) and a component tangent to the arc, which acts as the restoring force.     theta = radians(33)  fscale = 0.6  ft = 0.62  pivot = (0, 0)  bob = (sin(theta), -cos(theta))  mgEnd = (sin(theta), -cos(theta) - fscale)  ftEnd = (sin(theta) - ft*sin(theta), -cos(theta) + ft*cos(theta))  sinEnd = (sin(theta) - fscale*sin(theta)*cos(theta), -cos(theta) - fscale*sin(theta)*sin(theta))  cosEnd = (sin(theta) + fscale*cos(theta)*sin(theta), -cos(theta) - fscale*cos(theta)*cos(theta))          \\ell  \\theta   \\ell\\sin\\theta  x   \\overrightarrow{\\mathbf{F}}_T   m\\overrightarrow{\\mathbf{g}}   mg\\sin\\theta   mg\\cos\\theta   m                  Forces on a simple pendulum. The weight resolves into a radial component along the string, balanced by the tension , and a tangential component directed toward equilibrium, which acts as the restoring force. For small angles, gives .      Simple Harmonic Motion of a Pendulum as an Approximation   Use the remainder theorem to analyze the claim made in Giancoli's textbook that for small angles, . Specifically, show that the error is less than for angles below .  Here is the exact quote from Giancoli's textbook:    For angles less than , the difference between (in radians) and is less than .     Solution.      Blank workspace for checking Giancoli's claim about the small-angle approximation.        *Approximating the value of using Taylor series   Starred section. This one is for the interested reader. It will not be examined.  In this subsection, we will discuss how to approximate the value of using Taylor series. We will use the Taylor series for , which centered at is    Approximating using the Taylor series for   Use the Taylor series for to approximate the value of . Use Taylor's Remainder Theorem to find an upper bound for the error in this approximation, and show that the error decreases as the order of the Taylor polynomial increases.   Solution.      Blank workspace for approximating pi with the arctangent series and bounding the error.    For the record: the derivatives of satisfy and the resulting error bound is The bound goes to zero as , but very slowly: to guarantee an error of at most one needs .     As we saw in the previous example, Taylor series approached very slowly. In the project below, we will see how to use the so-called Euler's formula to approximate much faster. As you may know, there are many other methods to approximate , which we will not cover here.   Computing with Euler's identity   In we approximated by evaluating the Taylor series at , and Taylor's Remainder Theorem gave the error bound , which decreases very slowly. In this guided problem we compute far more efficiently using Euler's identity  which lets us evaluate the Taylor series at the small arguments and , where it converges much faster.    Proving Euler's identity   Let and . Use the addition formula to prove that .     Blank box in two rows, for computing the tangent of the sum and for the argument pinning down the angle.       The approximation   Let be the Taylor polynomial of order for centered at . Use Euler's identity to explain why Write out this approximation explicitly for .     Blank box in two rows, for justifying the approximation and for evaluating it at n equals three.       Bounding the error with the Remainder Theorem   In we showed that the derivatives of satisfy . Use to show that for  and conclude that      Blank box in two rows, for bounding the arctangent remainder and for combining the two remainders into the stated bound.       How much better is it?   Evaluate the error bound for and compare it with the bound obtained in for the same order. Then find the smallest for which the bound guarantees an error of at most .     Blank box in two rows, for evaluating the bound at n equals nine and for finding the smallest n meeting the tolerance.       The video below shows the approximation converging to , and compares its error, together with the Remainder-Theorem bound, against the much slower method at .    The error of Euler's-identity approximation (with its bound ) decreasing geometrically as increases, compared with the series at .         "
},
{
  "id": "ex-skel-taylor-limit-arctan-sin",
  "level": "2",
  "url": "subsec-skel-taylor-applications.html#ex-skel-taylor-limit-arctan-sin",
  "type": "Example",
  "number": "2.3.15",
  "title": "A <span class=\"process-math\">\\(\\frac{0}{0}\\)<\/span> limit by Taylor series.",
  "body": " A limit by Taylor series   Compute    Solution.      Blank box in four rows: the numerator and denominator as series, the factoring and cancellation, the limit, and why the remaining terms vanish.     "
},
{
  "id": "ex-skel-taylor-lhopital",
  "level": "2",
  "url": "subsec-skel-taylor-applications.html#ex-skel-taylor-lhopital",
  "type": "Example",
  "number": "2.3.16",
  "title": "Proving L’Hôpital’s rule with Taylor’s formula.",
  "body": " Proving L'Hôpital's rule with Taylor's formula   Let and have continuous second derivatives on an open interval containing , with and . Use Taylor's formula to prove L'Hôpital's rule:    Solution.      Blank box in four rows: Taylor's formula for f and for g, the quotient after cancelling the common factor, the limit as x tends to a, and the second equality.     "
},
{
  "id": "rmk-skel-lhopital-higher-order",
  "level": "2",
  "url": "subsec-skel-taylor-applications.html#rmk-skel-lhopital-higher-order",
  "type": "Remark",
  "number": "2.3.17",
  "title": "Why the rule sometimes has to be applied several times.",
  "body": " Why the rule sometimes has to be applied several times  If as well, the quotient is again of the form and L'Hôpital's rule has to be applied again. Taylor's formula explains what is going on. Suppose and have continuous derivatives near , their first derivatives vanish at , and . Then Taylor's formula with gives because each remainder is at most a constant times . The limit is the ratio of the first nonzero Taylor coefficients, which is exactly what applications of L'Hôpital's rule compute. In the first nonzero coefficients were those of . Check that , with and , agrees with the limit you found.  "
},
{
  "id": "ex-skel-taylor-integral-exp",
  "level": "2",
  "url": "subsec-skel-taylor-applications.html#ex-skel-taylor-integral-exp",
  "type": "Example",
  "number": "2.3.18",
  "title": "A definite integral with no elementary antiderivative.",
  "body": " A definite integral with no elementary antiderivative   The function has no elementary antiderivative, so the integral cannot be evaluated with the fundamental theorem of calculus. Use the Taylor polynomial of order of to approximate , bound the error with the Remainder Estimation Theorem, and find a value of that guarantees an error of at most .   Solution.      Blank box in four rows: the series with its remainder and the bound on the remainder, the integration from 0 to 1, the error bound, and the choice of n.     "
},
{
  "id": "ex-skel-taylor-integral-exp-sin",
  "level": "2",
  "url": "subsec-skel-taylor-applications.html#ex-skel-taylor-integral-exp-sin",
  "type": "Example",
  "number": "2.3.19",
  "title": "A non-elementary integral computed exactly.",
  "body": " A non-elementary integral computed exactly   In , term-by-term integration produced a series that we could only estimate . Sometimes, however, the series produced by term-by-term integration is one we already recognize, and then the integral can be evaluated exactly , even though the integrand has no elementary antiderivative. Show that    Hint. Each power of has to be integrated against on . Use the following fact from Calculus II, proved by integration by parts Let . Then . For , integration by parts with and gives , since as . By induction, . : for every integer ,    Solution. Integrating an infinite series term by term over the unbounded interval needs a justification, and the Remainder Estimation Theorem supplies one. Let be the partial sum of the series for , a polynomial of degree . For every derivative satisfies . The Taylor polynomial of of degree has no term, so it equals , and the Remainder Estimation Theorem gives . Dividing by , . Multiplying by , integrating, and using with , the integral differs from the partial sum by at most . This bound tends to as , so the partial sums of the Leibniz series converge to the integral. Since they also converge to , the integral equals . A numerical evaluation of the integral gives , which agrees with . The bound also shows why the Leibniz series converges slowly: to guarantee an error below we need roughly terms.      Blank box in three rows: a series for the integrand, the term-by-term integration, and recognizing the resulting series.     "
},
{
  "id": "fig-skel-ke-cartoon",
  "level": "2",
  "url": "subsec-skel-taylor-applications.html#fig-skel-ke-cartoon",
  "type": "Figure",
  "number": "2.3.20",
  "title": "",
  "body": " Relativistic versus Newtonian kinetic energy. The relativistic energy races toward a wall at the speed of light , while the Newtonian energy follows a gentle parabola; the two are approximately in agreement only when .      Krel(v) = 1\/sqrt(1 - v^2) - 1  Knewt(v) = v^2\/2               c  0    \\text{Relativistic}\\, K    \\text{Newtonian} \\,K     \\text{For}\\, v \\ll c: K_{\\text{rel}} \\approx K_{\\text{new}}               "
},
{
  "id": "ex-skel-newtonian-ke",
  "level": "2",
  "url": "subsec-skel-taylor-applications.html#ex-skel-newtonian-ke",
  "type": "Example",
  "number": "2.3.21",
  "title": "Newtonian kinetic energy as an approximation to relativistic kinetic energy when <span class=\"process-math\">\\(v \\ll c\\)<\/span>.",
  "body": " Newtonian kinetic energy as an approximation to relativistic kinetic energy when   Show that the kinetic energy of an object moving with velocity can be approximated by the formula when .   Solution.      Blank workspace for approximating the relativistic kinetic energy when v is much smaller than c.    When , we can therefore approximate the kinetic energy as:    "
},
{
  "id": "ex-skel-error-newtonian-ke",
  "level": "2",
  "url": "subsec-skel-taylor-applications.html#ex-skel-error-newtonian-ke",
  "type": "Example",
  "number": "2.3.22",
  "title": "Estimating the error in using the Newtonian kinetic energy formula to approximate the relativistic kinetic energy.",
  "body": " Estimating the error in using the Newtonian kinetic energy formula to approximate the relativistic kinetic energy   Assume that a car is moving with a velocity of ( miles per hour). Use the remainder's theorem to estimate the error in using the Newtonian kinetic energy formula to approximate the relativistic kinetic energy of the car. The speed of light is .   Solution.      Blank workspace for estimating the error in the Newtonian kinetic energy formula for the car.     "
},
{
  "id": "fig-skel-pendulum-forces",
  "level": "2",
  "url": "subsec-skel-taylor-applications.html#fig-skel-pendulum-forces",
  "type": "Figure",
  "number": "2.3.23",
  "title": "",
  "body": " Forces on a simple pendulum. The weight resolves into a component along the string (balanced by the tension ) and a component tangent to the arc, which acts as the restoring force.     theta = radians(33)  fscale = 0.6  ft = 0.62  pivot = (0, 0)  bob = (sin(theta), -cos(theta))  mgEnd = (sin(theta), -cos(theta) - fscale)  ftEnd = (sin(theta) - ft*sin(theta), -cos(theta) + ft*cos(theta))  sinEnd = (sin(theta) - fscale*sin(theta)*cos(theta), -cos(theta) - fscale*sin(theta)*sin(theta))  cosEnd = (sin(theta) + fscale*cos(theta)*sin(theta), -cos(theta) - fscale*cos(theta)*cos(theta))          \\ell  \\theta   \\ell\\sin\\theta  x   \\overrightarrow{\\mathbf{F}}_T   m\\overrightarrow{\\mathbf{g}}   mg\\sin\\theta   mg\\cos\\theta   m               "
},
{
  "id": "fig-skel-pendulum-forces-video",
  "level": "2",
  "url": "subsec-skel-taylor-applications.html#fig-skel-pendulum-forces-video",
  "type": "Figure",
  "number": "2.3.24",
  "title": "",
  "body": " Forces on a simple pendulum. The weight resolves into a radial component along the string, balanced by the tension , and a tangential component directed toward equilibrium, which acts as the restoring force. For small angles, gives .   "
},
{
  "id": "ex-skel-small-angle-pendulum",
  "level": "2",
  "url": "subsec-skel-taylor-applications.html#ex-skel-small-angle-pendulum",
  "type": "Example",
  "number": "2.3.25",
  "title": "Simple Harmonic Motion of a Pendulum as an Approximation.",
  "body": " Simple Harmonic Motion of a Pendulum as an Approximation   Use the remainder theorem to analyze the claim made in Giancoli's textbook that for small angles, . Specifically, show that the error is less than for angles below .  Here is the exact quote from Giancoli's textbook:    For angles less than , the difference between (in radians) and is less than .     Solution.      Blank workspace for checking Giancoli's claim about the small-angle approximation.     "
},
{
  "id": "ex-skel-approx-pi-arctan",
  "level": "2",
  "url": "subsec-skel-taylor-applications.html#ex-skel-approx-pi-arctan",
  "type": "Example",
  "number": "2.3.26",
  "title": "Approximating <span class=\"process-math\">\\(\\pi\\)<\/span> using the Taylor series for <span class=\"process-math\">\\(\\arctan(x)\\)<\/span>.",
  "body": " Approximating using the Taylor series for   Use the Taylor series for to approximate the value of . Use Taylor's Remainder Theorem to find an upper bound for the error in this approximation, and show that the error decreases as the order of the Taylor polynomial increases.   Solution.      Blank workspace for approximating pi with the arctangent series and bounding the error.    For the record: the derivatives of satisfy and the resulting error bound is The bound goes to zero as , but very slowly: to guarantee an error of at most one needs .   "
},
{
  "id": "proj-skel-euler-pi",
  "level": "2",
  "url": "subsec-skel-taylor-applications.html#proj-skel-euler-pi",
  "type": "Project",
  "number": "2.3.4.1",
  "title": "Computing <span class=\"process-math\">\\(\\pi\\)<\/span> with Euler’s identity.",
  "body": " Computing with Euler's identity   In we approximated by evaluating the Taylor series at , and Taylor's Remainder Theorem gave the error bound , which decreases very slowly. In this guided problem we compute far more efficiently using Euler's identity  which lets us evaluate the Taylor series at the small arguments and , where it converges much faster.    Proving Euler's identity   Let and . Use the addition formula to prove that .     Blank box in two rows, for computing the tangent of the sum and for the argument pinning down the angle.       The approximation   Let be the Taylor polynomial of order for centered at . Use Euler's identity to explain why Write out this approximation explicitly for .     Blank box in two rows, for justifying the approximation and for evaluating it at n equals three.       Bounding the error with the Remainder Theorem   In we showed that the derivatives of satisfy . Use to show that for  and conclude that      Blank box in two rows, for bounding the arctangent remainder and for combining the two remainders into the stated bound.       How much better is it?   Evaluate the error bound for and compare it with the bound obtained in for the same order. Then find the smallest for which the bound guarantees an error of at most .     Blank box in two rows, for evaluating the bound at n equals nine and for finding the smallest n meeting the tolerance.       The video below shows the approximation converging to , and compares its error, together with the Remainder-Theorem bound, against the much slower method at .    The error of Euler's-identity approximation (with its bound ) decreasing geometrically as increases, compared with the series at .      "
},
{
  "id": "subsec-skel-taylor-proof",
  "level": "1",
  "url": "subsec-skel-taylor-proof.html",
  "type": "Subsection",
  "number": "2.3.5",
  "title": "Proof of the remainder theorem",
  "body": " Proof of the remainder theorem  In this subsection, we will provide a proof of the remainder theorem.  Let be a function that has continuous derivatives on an open interval containing . We want to show that for each and for each positive integer , there exists a number between and such that where and   To prove this, we will first prove the following lemma:    Let be a function that is -times differentiable. Also, suppose that and , where . Then there exists a number between and such that .     Proof.      Blank workspace for proving the lemma.     The error function and its derivatives are zero at the point of expansion  Note that for the error function , we have .    Completing the proof.      Blank workspace for completing the proof of the remainder theorem.    "
},
{
  "id": "lemma-skel-mvt-zeros",
  "level": "2",
  "url": "subsec-skel-taylor-proof.html#lemma-skel-mvt-zeros",
  "type": "Lemma",
  "number": "2.3.28",
  "title": "",
  "body": "  Let be a function that is -times differentiable. Also, suppose that and , where . Then there exists a number between and such that .   "
},
{
  "id": "rmk-skel-zero-error-function",
  "level": "2",
  "url": "subsec-skel-taylor-proof.html#rmk-skel-zero-error-function",
  "type": "Remark",
  "number": "2.3.29",
  "title": "The error function and its derivatives are zero at the point of expansion.",
  "body": " The error function and its derivatives are zero at the point of expansion  Note that for the error function , we have .  "
},
{
  "id": "subsec-skel-3d-coordinate-system",
  "level": "1",
  "url": "subsec-skel-3d-coordinate-system.html",
  "type": "Subsection",
  "number": "3.1.1",
  "title": "The Rectangular Coordinate System",
  "body": " The Rectangular Coordinate System  To locate a point in the plane we need two numbers; to locate a point in space we need three. In this section we set up the rectangular coordinate system in space, which is the setting for everything that follows. We then measure distance, describe spheres, and practice translating between an equation and the surface or region it represents.  We will study the Cartesian coordinate system, which is also known as the rectangular coordinate system . We choose a point in space, called the origin , and three mutually perpendicular lines through it, called the coordinate axes and labelled the -, -, and -axis. A point in space is then described by an ordered triple , where , , and are the signed distances from the origin along the three axes.  On the axes below, mark off units along the -axis, then units parallel to the -axis, then units parallel to the -axis, and label the point you reach.     Empty set of three-dimensional coordinate axes labelled x, y, and z, meeting at the origin O, for plotting the point P with coordinates a, b, c.    The three axes must follow the right-hand rule : if the index finger of the right hand points along the positive -axis and the middle finger points along the positive -axis, then the thumb points along the positive -axis. illustrates this convention; the square corner marks in that figure are a reminder that the three axes are mutually orthogonal, so each pair of axes meets at a right angle. Every coordinate system in this course is arranged this way.  The right-hand rule will return in , where we use it in a second form to determine the direction of the cross product of two vectors.   The right-hand rule. With the index finger of the right hand along the positive -axis and the middle finger along the positive -axis, the thumb points along the positive -axis. The square corner marks record that the three axes are mutually orthogonal: each pair of axes meets at a right angle, even though the drawing on the page must distort those angles.    A right hand with the index finger extended along the positive x axis, the middle finger bent to point along the positive y axis, and the thumb extended upward along the positive z axis. A small arc marks the angle between the index and middle fingers. Three magenta square corner marks at the origin, one for each pair of axes, indicate that the x, y, and z axes are mutually perpendicular.      Now plot the point on the axes below.     Empty set of three-dimensional coordinate axes, extended in the negative x and negative z directions, for plotting the point negative 4, 3, negative 5.    "
},
{
  "id": "subsec-skel-3d-coordinate-system-3",
  "level": "2",
  "url": "subsec-skel-3d-coordinate-system.html#subsec-skel-3d-coordinate-system-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "rectangular coordinate system origin coordinate axes "
},
{
  "id": "subsec-skel-3d-coordinate-system-6",
  "level": "2",
  "url": "subsec-skel-3d-coordinate-system.html#subsec-skel-3d-coordinate-system-6",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "right-hand rule "
},
{
  "id": "fig-skel-3d-right-hand",
  "level": "2",
  "url": "subsec-skel-3d-coordinate-system.html#fig-skel-3d-right-hand",
  "type": "Figure",
  "number": "3.1.1",
  "title": "",
  "body": " The right-hand rule. With the index finger of the right hand along the positive -axis and the middle finger along the positive -axis, the thumb points along the positive -axis. The square corner marks record that the three axes are mutually orthogonal: each pair of axes meets at a right angle, even though the drawing on the page must distort those angles.    A right hand with the index finger extended along the positive x axis, the middle finger bent to point along the positive y axis, and the thumb extended upward along the positive z axis. A small arc marks the angle between the index and middle fingers. Three magenta square corner marks at the origin, one for each pair of axes, indicate that the x, y, and z axes are mutually perpendicular.     "
},
{
  "id": "subsec-skel-3d-planes-octants",
  "level": "1",
  "url": "subsec-skel-3d-planes-octants.html",
  "type": "Subsection",
  "number": "3.1.2",
  "title": "Coordinate Planes and Octants",
  "body": " Coordinate Planes and Octants  The three coordinate axes determine three coordinate planes . The -plane is the plane containing the - and -axes, and it is described by the single equation ; similarly the -plane is and the -plane is . These three planes are shown in .   The three coordinate planes: the -plane , the -plane , and the -plane . They divide space into eight octants.    Three shaded rectangles meeting at the origin at right angles represent the three coordinate planes. The horizontal one is the x y plane where z equals zero, and the two vertical ones are the x z plane where y equals zero and the y z plane where x equals zero.      In the plane the two axes create four quadrants; in space the three coordinate planes create eight octants . The first octant is the one in which , , and are all positive.  From , record the sign pattern of the octant a point lies in.     Blank box with three rows, for the sign pattern of the first octant, the sign pattern of the octant below it, and a count of the octants having a negative coordinate.    More generally, equations such as , , and represent planes parallel to the -, -, and -planes respectively. Each of these equations places one restriction on a point of space and leaves the other two coordinates free, so each describes a plane. Consequently a point can be thought of as the intersection of three such planes: the point of is the intersection of the planes , , and .   A point as the intersection of three planes. The planes , , and meet pairwise in three lines, and all three lines meet in the single point .    Three shaded planes, one for x equals 1, one for y equals 1, and one for z equals 1, intersect one another at right angles. Each pair of planes meets in a red line: the planes x equals 1 and y equals 1 meet in a vertical line, the planes x equals 1 and z equals 1 meet in a line running in the y direction, and the planes y equals 1 and z equals 1 meet in a line running in the x direction. All three red lines cross at the single common point, marked in green and labelled P with coordinates 1, 1, 1.      "
},
{
  "id": "subsec-skel-3d-planes-octants-2",
  "level": "2",
  "url": "subsec-skel-3d-planes-octants.html#subsec-skel-3d-planes-octants-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "coordinate planes "
},
{
  "id": "fig-skel-3d-coordinate-planes",
  "level": "2",
  "url": "subsec-skel-3d-planes-octants.html#fig-skel-3d-coordinate-planes",
  "type": "Figure",
  "number": "3.1.2",
  "title": "",
  "body": " The three coordinate planes: the -plane , the -plane , and the -plane . They divide space into eight octants.    Three shaded rectangles meeting at the origin at right angles represent the three coordinate planes. The horizontal one is the x y plane where z equals zero, and the two vertical ones are the x z plane where y equals zero and the y z plane where x equals zero.     "
},
{
  "id": "subsec-skel-3d-planes-octants-4",
  "level": "2",
  "url": "subsec-skel-3d-planes-octants.html#subsec-skel-3d-planes-octants-4",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "octants first octant "
},
{
  "id": "fig-skel-3d-three-planes",
  "level": "2",
  "url": "subsec-skel-3d-planes-octants.html#fig-skel-3d-three-planes",
  "type": "Figure",
  "number": "3.1.3",
  "title": "",
  "body": " A point as the intersection of three planes. The planes , , and meet pairwise in three lines, and all three lines meet in the single point .    Three shaded planes, one for x equals 1, one for y equals 1, and one for z equals 1, intersect one another at right angles. Each pair of planes meets in a red line: the planes x equals 1 and y equals 1 meet in a vertical line, the planes x equals 1 and z equals 1 meet in a line running in the y direction, and the planes y equals 1 and z equals 1 meet in a line running in the x direction. All three red lines cross at the single common point, marked in green and labelled P with coordinates 1, 1, 1.     "
},
{
  "id": "subsec-skel-3d-distance",
  "level": "1",
  "url": "subsec-skel-3d-distance.html",
  "type": "Subsection",
  "number": "3.1.3",
  "title": "Distance Between Two Points",
  "body": " Distance Between Two Points  The distance between two points and is denoted by and can be computed with the Pythagorean theorem. As shows, the segment is the diagonal of a rectangular box whose edges are parallel to the coordinate axes.   The segment is the diagonal of a box with edges parallel to the coordinate axes.    A rectangular box with edges parallel to the coordinate axes, drawn in a three dimensional coordinate system. The point P one, with coordinates x one, y one, z one, sits at the near lower corner of the box, and the point P two, with coordinates x two, y two, z two, sits at the opposite upper corner.      Derive the distance formula from that box.     Blank box in three rows, for the Pythagorean theorem in the base triangle, the Pythagorean theorem in the vertical triangle, and the distance formula that results from combining them.    Record the formula you obtained here, so it is easy to find later.   Distance in Space  For and ,    The video in builds the box of one edge at a time and applies the Pythagorean theorem twice, in the same two steps. Use it to check the derivation you just wrote.   Deriving the distance formula in space by applying the Pythagorean theorem twice: first in the base triangle , then in the vertical triangle .    "
},
{
  "id": "fig-skel-3d-distance",
  "level": "2",
  "url": "subsec-skel-3d-distance.html#fig-skel-3d-distance",
  "type": "Figure",
  "number": "3.1.4",
  "title": "",
  "body": " The segment is the diagonal of a box with edges parallel to the coordinate axes.    A rectangular box with edges parallel to the coordinate axes, drawn in a three dimensional coordinate system. The point P one, with coordinates x one, y one, z one, sits at the near lower corner of the box, and the point P two, with coordinates x two, y two, z two, sits at the opposite upper corner.     "
},
{
  "id": "fig-skel-video-distance-formula",
  "level": "2",
  "url": "subsec-skel-3d-distance.html#fig-skel-video-distance-formula",
  "type": "Figure",
  "number": "3.1.5",
  "title": "",
  "body": " Deriving the distance formula in space by applying the Pythagorean theorem twice: first in the base triangle , then in the vertical triangle .   "
},
{
  "id": "subsec-skel-3d-spheres",
  "level": "1",
  "url": "subsec-skel-3d-spheres.html",
  "type": "Subsection",
  "number": "3.1.4",
  "title": "Spheres",
  "body": " Spheres  A sphere of radius is the set of all points whose distance from a fixed center equals , as in .   A sphere of radius centered at : the set of all points at distance from the center.    A shaded sphere with its center marked and a segment of length a drawn from the center to a point P on the surface, illustrating that every point of the sphere is the same distance a from the center.      Turn that description into an equation.     Blank box in two rows, for the distance condition defining a sphere and for the equation of the sphere obtained by squaring it.     Equation of a Sphere  The sphere of radius centered at is     Recognizing a Sphere by Completing the Square   Describe the geometric surface represented by the following equation.    Solution.      Blank box with a large upper region for completing the square and a lower row split into a space for the center and a space for the radius.      "
},
{
  "id": "subsec-skel-3d-spheres-2",
  "level": "2",
  "url": "subsec-skel-3d-spheres.html#subsec-skel-3d-spheres-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "sphere "
},
{
  "id": "fig-skel-3d-sphere",
  "level": "2",
  "url": "subsec-skel-3d-spheres.html#fig-skel-3d-sphere",
  "type": "Figure",
  "number": "3.1.6",
  "title": "",
  "body": " A sphere of radius centered at : the set of all points at distance from the center.    A shaded sphere with its center marked and a segment of length a drawn from the center to a point P on the surface, illustrating that every point of the sphere is the same distance a from the center.     "
},
{
  "id": "ex-skel-3d-complete-square",
  "level": "2",
  "url": "subsec-skel-3d-spheres.html#ex-skel-3d-complete-square",
  "type": "Example",
  "number": "3.1.7",
  "title": "Recognizing a Sphere by Completing the Square.",
  "body": " Recognizing a Sphere by Completing the Square   Describe the geometric surface represented by the following equation.    Solution.      Blank box with a large upper region for completing the square and a lower row split into a space for the center and a space for the radius.     "
},
{
  "id": "subsec-skel-3d-describing-regions",
  "level": "1",
  "url": "subsec-skel-3d-describing-regions.html",
  "type": "Subsection",
  "number": "3.1.5",
  "title": "Describing Regions in Space",
  "body": " Describing Regions in Space  A single equation in , , and normally describes a surface, two simultaneous equations describe the curve where two surfaces meet, and inequalities describe solid regions. The next example collects several of these situations.   Describing Equations and Inequalities Geometrically   Describe the geometrical meaning of the following equalities and inequalities.            Solution.      Blank box divided into seven labelled rows, A through G, one for the description of each equation or inequality.    Now sketch parts A , B , D , and E on the four sets of axes below.     Empty three-dimensional axes labelled A, for sketching the plane x equals 1.     Empty three-dimensional axes labelled B, for sketching the line where the planes x equals 1 and y equals 2 meet.     Empty axes drawn in the picture plane, labelled D, for sketching the half spherical shell.     Empty axes drawn in the picture plane, labelled E, for sketching the infinite cylinder of radius one about the z axis.    Parts F and G are both built from the cylinder of part E . Sketch them on the axes below, and say in one line what changed.     Empty axes labelled F, for sketching the cylinder of radius one cut down to the slab between z equals negative one and z equals one.     Empty axes labelled G, for sketching the circle where the cylinder of radius one meets the plane z equals 3.      "
},
{
  "id": "ex-skel-3d-describe",
  "level": "2",
  "url": "subsec-skel-3d-describing-regions.html#ex-skel-3d-describe",
  "type": "Example",
  "number": "3.1.8",
  "title": "Describing Equations and Inequalities Geometrically.",
  "body": " Describing Equations and Inequalities Geometrically   Describe the geometrical meaning of the following equalities and inequalities.            Solution.      Blank box divided into seven labelled rows, A through G, one for the description of each equation or inequality.    Now sketch parts A , B , D , and E on the four sets of axes below.     Empty three-dimensional axes labelled A, for sketching the plane x equals 1.     Empty three-dimensional axes labelled B, for sketching the line where the planes x equals 1 and y equals 2 meet.     Empty axes drawn in the picture plane, labelled D, for sketching the half spherical shell.     Empty axes drawn in the picture plane, labelled E, for sketching the infinite cylinder of radius one about the z axis.    Parts F and G are both built from the cylinder of part E . Sketch them on the axes below, and say in one line what changed.     Empty axes labelled F, for sketching the cylinder of radius one cut down to the slab between z equals negative one and z equals one.     Empty axes labelled G, for sketching the circle where the cylinder of radius one meets the plane z equals 3.     "
},
{
  "id": "subsec-skel-vec-definitions",
  "level": "1",
  "url": "subsec-skel-vec-definitions.html",
  "type": "Subsection",
  "number": "3.2.1",
  "title": "Definitions, Terminology, and Notation",
  "body": " Definitions, Terminology, and Notation  Some quantities can be described using real numbers alone, such as time or temperature. To describe other quantities we need a direction as well as a magnitude. Consider the velocity of a car: we need to know both the speed of the car and its direction of motion to specify its velocity completely. For instance, we might say that the car is moving with speed miles per hour in the direction of north. Such quantities are referred to as vector quantities , and they are the subject of this section.  A vector is a directed line segment from an initial point  to a terminal point  , and is denoted by . We denote the length of a vector by . See .   A vector is a directed line segment. It carries two pieces of information: a direction, shown by the arrowhead, and a magnitude, which is its length .          A    B    \\text{initial point}    \\text{terminal point}    \\overrightarrow{AB}               Two vectors are equal if they have the same direction and the same magnitude. Notice that this definition says nothing about where a vector is located: a vector may be moved around the plane freely, and as long as its direction and length are unchanged it is the same vector. The vectors shown in are all equal to each other, .   Four equal vectors. They have different initial points, but the same direction and the same length, so . Only begins at the origin.            A    B    C    D    O    P    E    F                Only one of the vectors in starts from the origin. We say that is in standard position , and we denote it by a bold letter such as , which is also referred to as the standard position vector .  In 2D, if the initial point of a vector is the origin, i.e. , and its final point is , then the component form of the vector is . In 3D, if the initial point of a vector is the origin, i.e. , and its final point is , then the component form of the vector is .   The vector and its standard position vector . The two arrows are equal as vectors; only the second one begins at the origin.    A three dimensional coordinate system. A blue arrow runs from the point P to the point Q. A second arrow of the same length and direction, drawn in magenta, runs from the origin to the point with coordinates v one, v two, v three. Dashed lines drop from the tip of the magenta arrow to show its three components along the axes.      Read the components of off .     Blank box in two rows, one for the components of the standard position vector in terms of the coordinates of P and Q, and one for its length.     Components and Length  For and , the standard position vector of is and its magnitude is     Length and Standard Position Vector      Compute the length of the vector with the initial point and the final point .    Find the standard position vector corresponding to this vector.      Solution.      Blank box in three rows, for the length of the vector P Q, for its standard position vector, and for the check that the two lengths agree.      "
},
{
  "id": "subsec-skel-vec-definitions-2",
  "level": "2",
  "url": "subsec-skel-vec-definitions.html#subsec-skel-vec-definitions-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "vector quantities "
},
{
  "id": "subsec-skel-vec-definitions-3",
  "level": "2",
  "url": "subsec-skel-vec-definitions.html#subsec-skel-vec-definitions-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "vector initial point terminal point "
},
{
  "id": "fig-skel-vec-directed-segment",
  "level": "2",
  "url": "subsec-skel-vec-definitions.html#fig-skel-vec-directed-segment",
  "type": "Figure",
  "number": "3.2.1",
  "title": "",
  "body": " A vector is a directed line segment. It carries two pieces of information: a direction, shown by the arrowhead, and a magnitude, which is its length .          A    B    \\text{initial point}    \\text{terminal point}    \\overrightarrow{AB}              "
},
{
  "id": "subsec-skel-vec-definitions-5",
  "level": "2",
  "url": "subsec-skel-vec-definitions.html#subsec-skel-vec-definitions-5",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "equal "
},
{
  "id": "fig-skel-vec-equal",
  "level": "2",
  "url": "subsec-skel-vec-definitions.html#fig-skel-vec-equal",
  "type": "Figure",
  "number": "3.2.2",
  "title": "",
  "body": " Four equal vectors. They have different initial points, but the same direction and the same length, so . Only begins at the origin.            A    B    C    D    O    P    E    F               "
},
{
  "id": "subsec-skel-vec-definitions-7",
  "level": "2",
  "url": "subsec-skel-vec-definitions.html#subsec-skel-vec-definitions-7",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "standard position standard position vector "
},
{
  "id": "subsec-skel-vec-definitions-8",
  "level": "2",
  "url": "subsec-skel-vec-definitions.html#subsec-skel-vec-definitions-8",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "component form "
},
{
  "id": "fig-skel-vec-components",
  "level": "2",
  "url": "subsec-skel-vec-definitions.html#fig-skel-vec-components",
  "type": "Figure",
  "number": "3.2.3",
  "title": "",
  "body": " The vector and its standard position vector . The two arrows are equal as vectors; only the second one begins at the origin.    A three dimensional coordinate system. A blue arrow runs from the point P to the point Q. A second arrow of the same length and direction, drawn in magenta, runs from the origin to the point with coordinates v one, v two, v three. Dashed lines drop from the tip of the magenta arrow to show its three components along the axes.     "
},
{
  "id": "ex-skel-vec-length",
  "level": "2",
  "url": "subsec-skel-vec-definitions.html#ex-skel-vec-length",
  "type": "Example",
  "number": "3.2.4",
  "title": "Length and Standard Position Vector.",
  "body": " Length and Standard Position Vector      Compute the length of the vector with the initial point and the final point .    Find the standard position vector corresponding to this vector.      Solution.      Blank box in three rows, for the length of the vector P Q, for its standard position vector, and for the check that the two lengths agree.     "
},
{
  "id": "subsec-skel-vec-algebra",
  "level": "1",
  "url": "subsec-skel-vec-algebra.html",
  "type": "Subsection",
  "number": "3.2.2",
  "title": "Vector Algebra Operations",
  "body": " Vector Algebra Operations   Vector Addition   Let and . The sum of and is the vector      Parallelogram law. The parallelogram law tells us how to add two vectors geometrically, and is described in . Placing the tail of at the head of produces the sum as the third side of a triangle; equivalently, drawing both vectors from a common initial point makes the sum the diagonal of the parallelogram they span.   The parallelogram law: head to tail on the left, the diagonal of the parallelogram on the right.         x  y     x  y              Adding Two Vectors   Add the following two vectors geometrically and algebraically.    Solution.      Blank box for the algebraic computation of the sum of the two vectors.     Empty coordinate grid running from negative four to three horizontally and negative one to four vertically, for drawing the two vectors and the parallelogram whose diagonal is their sum.       Scalar Multiplication   Let and let be a scalar. The scalar multiple  is the vector     Note that both definitions can be reduced to the 2D case simply by removing the last components of the vectors.  Scaling a vector by scales its length by . Show this.     Blank workspace for showing that the length of k times u equals the absolute value of k times the length of u.     Length of a Scalar Multiple      The vector has the same length as ; however, the two vectors point in opposite directions. In general the length of is times the length of , and if the two vectors point in the same direction, whereas if they point in opposite directions. shows several examples.   Scalar multiples of . Multiplying by or stretches the vector without turning it; multiplying by stretches it and reverses its direction.           \\mathbf u    1.5\\,\\mathbf u    2\\,\\mathbf u    -2\\,\\mathbf u                 Vector Subtraction   Subtraction is handled with the same idea: the difference  means so we reverse and then add. Geometrically, is the vector that points from the head of to the head of when both are drawn from a common initial point.     Adding and Subtracting Geometrically   Given the two vectors and , find and geometrically.   Solution.      Empty coordinate grid running from negative three to three horizontally and negative three to four vertically, for drawing the two vectors, the reversed vector, and the two parallelograms.     Blank box in two rows, for the components of the sum and of the difference read off the grid.      The operations satisfy the familiar algebraic rules collected in .   Properties of Vector Operations   Let , , be vectors and , be scalars. Then     "
},
{
  "id": "def-skel-vec-addition",
  "level": "2",
  "url": "subsec-skel-vec-algebra.html#def-skel-vec-addition",
  "type": "Definition",
  "number": "3.2.5",
  "title": "Vector Addition.",
  "body": " Vector Addition   Let and . The sum of and is the vector    "
},
{
  "id": "subsec-skel-vec-algebra-3",
  "level": "2",
  "url": "subsec-skel-vec-algebra.html#subsec-skel-vec-algebra-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Parallelogram law. "
},
{
  "id": "fig-skel-vec-parallelogram",
  "level": "2",
  "url": "subsec-skel-vec-algebra.html#fig-skel-vec-parallelogram",
  "type": "Figure",
  "number": "3.2.6",
  "title": "",
  "body": " The parallelogram law: head to tail on the left, the diagonal of the parallelogram on the right.         x  y     x  y            "
},
{
  "id": "ex-skel-vec-add",
  "level": "2",
  "url": "subsec-skel-vec-algebra.html#ex-skel-vec-add",
  "type": "Example",
  "number": "3.2.7",
  "title": "Adding Two Vectors.",
  "body": " Adding Two Vectors   Add the following two vectors geometrically and algebraically.    Solution.      Blank box for the algebraic computation of the sum of the two vectors.     Empty coordinate grid running from negative four to three horizontally and negative one to four vertically, for drawing the two vectors and the parallelogram whose diagonal is their sum.     "
},
{
  "id": "def-skel-vec-scalar",
  "level": "2",
  "url": "subsec-skel-vec-algebra.html#def-skel-vec-scalar",
  "type": "Definition",
  "number": "3.2.8",
  "title": "Scalar Multiplication.",
  "body": " Scalar Multiplication   Let and let be a scalar. The scalar multiple  is the vector    "
},
{
  "id": "fig-skel-vec-scalar",
  "level": "2",
  "url": "subsec-skel-vec-algebra.html#fig-skel-vec-scalar",
  "type": "Figure",
  "number": "3.2.9",
  "title": "",
  "body": " Scalar multiples of . Multiplying by or stretches the vector without turning it; multiplying by stretches it and reverses its direction.           \\mathbf u    1.5\\,\\mathbf u    2\\,\\mathbf u    -2\\,\\mathbf u               "
},
{
  "id": "def-skel-vec-subtraction",
  "level": "2",
  "url": "subsec-skel-vec-algebra.html#def-skel-vec-subtraction",
  "type": "Definition",
  "number": "3.2.10",
  "title": "Vector Subtraction.",
  "body": " Vector Subtraction   Subtraction is handled with the same idea: the difference  means so we reverse and then add. Geometrically, is the vector that points from the head of to the head of when both are drawn from a common initial point.   "
},
{
  "id": "ex-skel-vec-add-subtract",
  "level": "2",
  "url": "subsec-skel-vec-algebra.html#ex-skel-vec-add-subtract",
  "type": "Example",
  "number": "3.2.11",
  "title": "Adding and Subtracting Geometrically.",
  "body": " Adding and Subtracting Geometrically   Given the two vectors and , find and geometrically.   Solution.      Empty coordinate grid running from negative three to three horizontally and negative three to four vertically, for drawing the two vectors, the reversed vector, and the two parallelograms.     Blank box in two rows, for the components of the sum and of the difference read off the grid.     "
},
{
  "id": "thm-skel-vec-properties",
  "level": "2",
  "url": "subsec-skel-vec-algebra.html#thm-skel-vec-properties",
  "type": "Theorem",
  "number": "3.2.12",
  "title": "Properties of Vector Operations.",
  "body": " Properties of Vector Operations   Let , , be vectors and , be scalars. Then    "
},
{
  "id": "subsec-skel-vec-unit",
  "level": "1",
  "url": "subsec-skel-vec-unit.html",
  "type": "Subsection",
  "number": "3.2.3",
  "title": "Unit Vectors",
  "body": " Unit Vectors  Vectors of length one are referred to as unit vectors . The standard unit vectors are the ones pointing in the positive direction of , , and , and they are denoted by , , and respectively, as in .   Empty axes for the standard unit vectors , , and , and for the decomposition of a vector into components along the axes.    A three dimensional coordinate system with x, y and z axes and nothing drawn on it.      Combining and , any vector can be written as a linear combination of , , and as   To find a unit vector pointing in the same direction as a nonzero vector , we divide by its own length. We write , read a hat , for the resulting unit vector: From now on a hat always marks a vector of length one, as it does for the standard unit vectors , , and .  Check that really does produce a unit vector.     Blank workspace, one line high, for verifying that a hat has length one.     Standard Unit Vectors and a Unit Direction   Consider the two vectors and .   Express in terms of the standard unit vectors.    Find the unit vector in the direction of .      Solution.      Blank box in three rows, for the sum written with the standard unit vectors, for its length, and for the unit vector in its direction.      "
},
{
  "id": "subsec-skel-vec-unit-2",
  "level": "2",
  "url": "subsec-skel-vec-unit.html#subsec-skel-vec-unit-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "unit vectors standard unit vectors "
},
{
  "id": "fig-skel-vec-ijk",
  "level": "2",
  "url": "subsec-skel-vec-unit.html#fig-skel-vec-ijk",
  "type": "Figure",
  "number": "3.2.13",
  "title": "",
  "body": " Empty axes for the standard unit vectors , , and , and for the decomposition of a vector into components along the axes.    A three dimensional coordinate system with x, y and z axes and nothing drawn on it.     "
},
{
  "id": "ex-skel-vec-unit",
  "level": "2",
  "url": "subsec-skel-vec-unit.html#ex-skel-vec-unit",
  "type": "Example",
  "number": "3.2.14",
  "title": "Standard Unit Vectors and a Unit Direction.",
  "body": " Standard Unit Vectors and a Unit Direction   Consider the two vectors and .   Express in terms of the standard unit vectors.    Find the unit vector in the direction of .      Solution.      Blank box in three rows, for the sum written with the standard unit vectors, for its length, and for the unit vector in its direction.     "
},
{
  "id": "subsec-skel-dot-product",
  "level": "1",
  "url": "subsec-skel-dot-product.html",
  "type": "Subsection",
  "number": "3.3.1",
  "title": "The Dot Product and the Angle between Two Vectors",
  "body": " The Dot Product and the Angle between Two Vectors  Consider two vectors and , and let , as shown in . By the law of cosines,    The vectors , , and , together with the angle between and .     u=(1.5,4)  v=(4,1)  w=u-v       \\mathbf u    \\mathbf v    \\mathbf w    \\theta                 Proving the law of cosines: drop a perpendicular from the tip of and apply the Pythagorean theorem to the right triangle whose hypotenuse is .    Now compute a second way, in components, and compare the two answers.     Blank box in three rows, for the component expansion of the length of w squared, for equating it with the law of cosines, and for the resulting formula for the cosine of the angle.     Angle between Two Vectors   Let and be two nonzero vectors, and let , with , be the angle between them. Then      Dot Product   The term in the numerator of is known as the dot product of the two vectors and , and is denoted .        Computing a dot product   Let and . Compute , and use it to find the angle between and .   Solution.      Blank box in four rows, for the dot product and the predicted type of angle, for the two lengths, for the cosine of the angle, and for the angle itself.       Orthogonal vectors  If the two vectors and are orthogonal, then , which means . Conversely, if and are two vectors such that , then and are orthogonal.       A right triangle detected with the dot product   Consider the triangle with vertices , , and . Show that this is a right triangle using the dot product and the orthogonality criterion .   Solution.      Empty coordinate grid running from negative two and a half to two and a half in both directions, for plotting the triangle with vertices A, B, and C.     Blank box in two rows, for the two vectors leaving the right-angle vertex together with their dot product, and for the conclusion.       The remaining angles of the triangle   For the triangle of , calculate the remaining angles.   Solution.      Blank box in two rows, one for the computation of the angle at vertex A and one for the angle at vertex B.       Properties of the Dot Product    If , , and are any vectors and is a scalar, then             Prove properties 1, 3, and 4.     Blank box in three labelled rows, one for the proof of each of properties one, three, and four of the dot product.     "
},
{
  "id": "fig-skel-law-of-cosines",
  "level": "2",
  "url": "subsec-skel-dot-product.html#fig-skel-law-of-cosines",
  "type": "Figure",
  "number": "3.3.1",
  "title": "",
  "body": " The vectors , , and , together with the angle between and .     u=(1.5,4)  v=(4,1)  w=u-v       \\mathbf u    \\mathbf v    \\mathbf w    \\theta               "
},
{
  "id": "fig-skel-law-of-cosines-video",
  "level": "2",
  "url": "subsec-skel-dot-product.html#fig-skel-law-of-cosines-video",
  "type": "Figure",
  "number": "3.3.2",
  "title": "",
  "body": " Proving the law of cosines: drop a perpendicular from the tip of and apply the Pythagorean theorem to the right triangle whose hypotenuse is .   "
},
{
  "id": "thm-skel-angle-formula",
  "level": "2",
  "url": "subsec-skel-dot-product.html#thm-skel-angle-formula",
  "type": "Theorem",
  "number": "3.3.3",
  "title": "Angle between Two Vectors.",
  "body": " Angle between Two Vectors   Let and be two nonzero vectors, and let , with , be the angle between them. Then    "
},
{
  "id": "def-skel-dot-product",
  "level": "2",
  "url": "subsec-skel-dot-product.html#def-skel-dot-product",
  "type": "Definition",
  "number": "3.3.4",
  "title": "Dot Product.",
  "body": " Dot Product   The term in the numerator of is known as the dot product of the two vectors and , and is denoted .      "
},
{
  "id": "ex-skel-dot-product-compute",
  "level": "2",
  "url": "subsec-skel-dot-product.html#ex-skel-dot-product-compute",
  "type": "Example",
  "number": "3.3.5",
  "title": "Computing a dot product.",
  "body": " Computing a dot product   Let and . Compute , and use it to find the angle between and .   Solution.      Blank box in four rows, for the dot product and the predicted type of angle, for the two lengths, for the cosine of the angle, and for the angle itself.     "
},
{
  "id": "skel-remark-orthogonal",
  "level": "2",
  "url": "subsec-skel-dot-product.html#skel-remark-orthogonal",
  "type": "Remark",
  "number": "3.3.6",
  "title": "Orthogonal vectors.",
  "body": " Orthogonal vectors  If the two vectors and are orthogonal, then , which means . Conversely, if and are two vectors such that , then and are orthogonal.     "
},
{
  "id": "ex-skel-right-triangle",
  "level": "2",
  "url": "subsec-skel-dot-product.html#ex-skel-right-triangle",
  "type": "Example",
  "number": "3.3.7",
  "title": "A right triangle detected with the dot product.",
  "body": " A right triangle detected with the dot product   Consider the triangle with vertices , , and . Show that this is a right triangle using the dot product and the orthogonality criterion .   Solution.      Empty coordinate grid running from negative two and a half to two and a half in both directions, for plotting the triangle with vertices A, B, and C.     Blank box in two rows, for the two vectors leaving the right-angle vertex together with their dot product, and for the conclusion.     "
},
{
  "id": "ex-skel-remaining-angles",
  "level": "2",
  "url": "subsec-skel-dot-product.html#ex-skel-remaining-angles",
  "type": "Example",
  "number": "3.3.8",
  "title": "The remaining angles of the triangle.",
  "body": " The remaining angles of the triangle   For the triangle of , calculate the remaining angles.   Solution.      Blank box in two rows, one for the computation of the angle at vertex A and one for the angle at vertex B.     "
},
{
  "id": "fact-skel-properties",
  "level": "2",
  "url": "subsec-skel-dot-product.html#fact-skel-properties",
  "type": "Fact",
  "number": "3.3.9",
  "title": "",
  "body": "  If , , and are any vectors and is a scalar, then            "
},
{
  "id": "subsec-skel-projection",
  "level": "1",
  "url": "subsec-skel-projection.html",
  "type": "Subsection",
  "number": "3.3.2",
  "title": "Projection of <span class=\"process-math\">\\(\\mathbf u\\)<\/span> in the Direction of <span class=\"process-math\">\\(\\mathbf v\\)<\/span>",
  "body": " Projection of in the Direction of  The dot product measures how much two vectors point in the same direction. This section turns that measurement into a vector: given and , we ask how much of lies along . The answer is the projection of onto , and it lets us split any vector into a part that points along and a part perpendicular to it. That decomposition is what makes the dot product useful in practice it is how we find the component of a force along a direction of motion, as in , or the component of gravity down a slope.  The projection of in the direction of is denoted , and is shown in .   The vectors and , for the projection of in the direction of and the perpendicular component .         \\mathbf v    \\mathbf u    \\theta               Build the projection formula from that picture.     Blank box in three rows, for the projection written as a length times a unit direction, for the substitution of the cosine of the angle, and for the simplified projection formula.     Projection Formula         Writing as Two Vectors, One Parallel and One Perpendicular to  As can be seen in , is parallel to , and the vector is perpendicular to it. Also, the sum of these two vectors equals . This means we can write as      Blank box in two rows, for writing u as its projection onto v plus the remainder, and for substituting the projection formula to fill in equation (3.3.6).     The projection of onto as a shadow cast by light from above.     Decomposing a vector into parallel and perpendicular parts   Consider the two vectors and . Write as a sum of two vectors, one of which is parallel to and the other perpendicular to it.   Solution.      Blank box in four rows, for the dot product and the length of v, for the parallel component, for the perpendicular component, and for the orthogonality check.    To achieve a visual understanding of this decomposition, watch the video below.   Decomposing into , lying in the -plane along , and , pointing straight up.       Concept Check   Everything in rests on the claim read off from : that is parallel to , and that is perpendicular to . A picture is not a proof. Explain why each half of the claim is true.     Blank box in two labelled rows, one for the parallel half of the claim and a taller one for the perpendicular half.        The Big Picture  The map below gathers the ideas of this section so far on one page: the dot product and the angle between two vectors, and the projection of one vector onto another. An arrow between two topics means the second builds on the first, and the gold arrows mark a derivation, where a formula follows from the topic behind it.  Every topic on the map is a link to the part of the section where it is covered. For comfortable reading, open the map full size in a new tab .      "
},
{
  "id": "subsec-skel-projection-2",
  "level": "2",
  "url": "subsec-skel-projection.html#subsec-skel-projection-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "projection "
},
{
  "id": "fig-skel-projection",
  "level": "2",
  "url": "subsec-skel-projection.html#fig-skel-projection",
  "type": "Figure",
  "number": "3.3.10",
  "title": "",
  "body": " The vectors and , for the projection of in the direction of and the perpendicular component .         \\mathbf v    \\mathbf u    \\theta              "
},
{
  "id": "fact-skel-projection-formula",
  "level": "2",
  "url": "subsec-skel-projection.html#fact-skel-projection-formula",
  "type": "Fact",
  "number": "3.3.11",
  "title": "Projection Formula.",
  "body": " Projection Formula       "
},
{
  "id": "fig-skel-projection-shadow",
  "level": "2",
  "url": "subsec-skel-projection.html#fig-skel-projection-shadow",
  "type": "Figure",
  "number": "3.3.12",
  "title": "",
  "body": " The projection of onto as a shadow cast by light from above.   "
},
{
  "id": "ex-skel-decomposition",
  "level": "2",
  "url": "subsec-skel-projection.html#ex-skel-decomposition",
  "type": "Example",
  "number": "3.3.13",
  "title": "Decomposing a vector into parallel and perpendicular parts.",
  "body": " Decomposing a vector into parallel and perpendicular parts   Consider the two vectors and . Write as a sum of two vectors, one of which is parallel to and the other perpendicular to it.   Solution.      Blank box in four rows, for the dot product and the length of v, for the parallel component, for the perpendicular component, and for the orthogonality check.    To achieve a visual understanding of this decomposition, watch the video below.   Decomposing into , lying in the -plane along , and , pointing straight up.     "
},
{
  "id": "skel-check-projection-decomposition",
  "level": "2",
  "url": "subsec-skel-projection.html#skel-check-projection-decomposition",
  "type": "Checkpoint",
  "number": "3.3.15",
  "title": "Concept Check.",
  "body": " Concept Check   Everything in rests on the claim read off from : that is parallel to , and that is perpendicular to . A picture is not a proof. Explain why each half of the claim is true.     Blank box in two labelled rows, one for the parallel half of the claim and a taller one for the perpendicular half.     "
},
{
  "id": "subsec-skel-work",
  "level": "1",
  "url": "subsec-skel-work.html",
  "type": "Subsection",
  "number": "3.3.3",
  "title": "Application in Physics: Work",
  "body": " Application in Physics: Work  Consider the scenario in which a constant force causes an object to move from point to point , as shown in . The vector is often denoted and is referred to as the displacement vector . The work done by the force is then   Work    where is the magnitude of the force in the direction of motion, as computed in .     A constant force acting on an object causing a displacement from to .     A force displaces an object from to along the displacement vector . The reference segment shows the magnitude of the force in the direction of motion, .     P=(0,0)  Q=(4,0)  Fv=(2,1.5)  R=(6,0)   P  Q   \\mathbf D    \\mathbf F     \\theta    \\|\\mathbf F\\|\\cos\\theta                    Computing work done by a force   A force is given by the vector and moves a particle from the point to the point . Find the work done.   Solution.      Blank box in two rows, one for the displacement vector and one for the work done.    For more help, watch the video below.   Set up the work computation: build the displacement vector first, then take the dot product. What do you get?       Gravity on an incline   Suppose a mass of is resting on an inclined plane. Gravity exerts a force equivalent to on the object, where is the gravitational acceleration. Suppose the incline is tilted at a angle. Compute the components of the force that are parallel and perpendicular to the inclined plane.   Forces acting on a mass on a incline: the weight resolves into a component down the slope and a component into the surface, with .          30^{\\circ}      \\overrightarrow{F}   \\overrightarrow{F}_{\\parallel}   \\overrightarrow{F}_{\\perp}                 Solution.      Blank box in four rows, for the magnitude and vector form of the weight, for the unit vector down the slope, for the component parallel to the incline, and for the component perpendicular to it.     Decomposing gravity on a incline: the parallel component pulls the mass down the slope, and the perpendicular component presses it into the surface.      "
},
{
  "id": "subsec-skel-work-2",
  "level": "2",
  "url": "subsec-skel-work.html#subsec-skel-work-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "displacement vector "
},
{
  "id": "def-skel-work",
  "level": "2",
  "url": "subsec-skel-work.html#def-skel-work",
  "type": "Definition",
  "number": "3.3.16",
  "title": "Work.",
  "body": " Work    where is the magnitude of the force in the direction of motion, as computed in .   "
},
{
  "id": "fig-skel-work-force",
  "level": "2",
  "url": "subsec-skel-work.html#fig-skel-work-force",
  "type": "Figure",
  "number": "3.3.17",
  "title": "",
  "body": " A constant force acting on an object causing a displacement from to .   "
},
{
  "id": "fig-skel-work",
  "level": "2",
  "url": "subsec-skel-work.html#fig-skel-work",
  "type": "Figure",
  "number": "3.3.18",
  "title": "",
  "body": " A force displaces an object from to along the displacement vector . The reference segment shows the magnitude of the force in the direction of motion, .     P=(0,0)  Q=(4,0)  Fv=(2,1.5)  R=(6,0)   P  Q   \\mathbf D    \\mathbf F     \\theta    \\|\\mathbf F\\|\\cos\\theta                  "
},
{
  "id": "ex-skel-work",
  "level": "2",
  "url": "subsec-skel-work.html#ex-skel-work",
  "type": "Example",
  "number": "3.3.19",
  "title": "Computing work done by a force.",
  "body": " Computing work done by a force   A force is given by the vector and moves a particle from the point to the point . Find the work done.   Solution.      Blank box in two rows, one for the displacement vector and one for the work done.    For more help, watch the video below.   Set up the work computation: build the displacement vector first, then take the dot product. What do you get?     "
},
{
  "id": "ex-skel-inclined-plane",
  "level": "2",
  "url": "subsec-skel-work.html#ex-skel-inclined-plane",
  "type": "Example",
  "number": "3.3.21",
  "title": "Gravity on an incline.",
  "body": " Gravity on an incline   Suppose a mass of is resting on an inclined plane. Gravity exerts a force equivalent to on the object, where is the gravitational acceleration. Suppose the incline is tilted at a angle. Compute the components of the force that are parallel and perpendicular to the inclined plane.   Forces acting on a mass on a incline: the weight resolves into a component down the slope and a component into the surface, with .          30^{\\circ}      \\overrightarrow{F}   \\overrightarrow{F}_{\\parallel}   \\overrightarrow{F}_{\\perp}                 Solution.      Blank box in four rows, for the magnitude and vector form of the weight, for the unit vector down the slope, for the component parallel to the incline, and for the component perpendicular to it.     Decomposing gravity on a incline: the parallel component pulls the mass down the slope, and the perpendicular component presses it into the surface.     "
},
{
  "id": "subsec-skel-data-science",
  "level": "1",
  "url": "subsec-skel-data-science.html",
  "type": "Subsection",
  "number": "3.3.4",
  "title": "*Application in Data Science: Measuring Similarity in Tastes",
  "body": " *Application in Data Science: Measuring Similarity in Tastes   Starred section. This one is for the interested reader. It will not be examined.  Every time a streaming service tells you because you watched Sinners , some piece of software has decided that your taste resembles the taste of other people in its database. Deciding whose taste resembles whose can be framed as a geometry problem, and one tool that can help us decide is the dot product.  The first step is to turn taste into a vector. Fix a list of movies and ask each person to rate every one of them on a scale from to , where means loved it , means I want those two hours back , and means indifference. Reading the ratings off in the same order for everybody turns each person into a vector, and the question do these two people have similar taste? becomes a question about the angle between two vectors, which by is exactly what the dot product measures.   Angular Distance and Cosine Similarity   Let and be two nonzero vectors. Their angular distance is the angle between them, obtained from , The quantity appearing inside is called the cosine similarity of and . The smaller the angular distance, the more similar the two vectors.    Angular distance asks how nearly do these two vectors point the same way? Notice that it is completely blind to the lengths of and : multiplying either vector by a positive number leaves untouched. We will come back to what that means for moviegoers.   Two Movies at a Time  Two movies give vectors in , which we can draw. Take two of the ten films nominated for Best Picture at the 2026 Academy Awards, Sinners and Hamnet , and record each person's rating of Sinners as the first component and of Hamnet as the second. Mehdi, Norm, and Popcorn rate them as follows: Mehdi and Norm both enjoyed the two films; Popcorn sat through both of them and regretted it. shows the three taste vectors.   The taste vectors (Mehdi), (Norm), and (Popcorn). The angle is the angular distance between and .     m=(4,5)  n=(5,3)  d=(-4,-2)        \\theta   🤓  😎  🤪  Mehdi  Norm  Popcorn                 Who should watch a movie together?   Using the taste vectors above, rank the three pairs by angular distance.   Solution.    Angular distance between the three taste vectors.    Pair      Mehdi, Norm  Mehdi, Popcorn  Norm, Popcorn       Blank box in two rows, one for the lengths and dot products behind the table and one for the conclusion about which pair has the most similar taste.        Angular Distance Ignores Enthusiasm  Suppose Ray, Vera, and Gus rate the same two films as in .   Ray, Vera, and Gus. Ray's vector lies along Gus's vector , so their angular distance is , even though Gus handed out far more generous ratings.     r=(2,2)  v=(5,4)  g=(5,5)       😐  🤩  🥳  Ray  Vera  Gus               Find and .     Blank box in three rows, for the angular distance between Ray and Gus with its reason, for the angular distance between Vera and Gus, and for the interpretation.      More Movies, More Dimensions  Nothing above depended on there being exactly two movies. With movies, a person's taste vector is in , the dot product of becomes a sum of products, , and the length of a vector becomes . The angular distance of carries over verbatim:   We can no longer draw the picture, but every formula still applies, and the language of still means something: two taste vectors with are orthogonal, an angular distance of , which here says that knowing one person's ratings tells you nothing about the other's. This is what makes the dot product useful in practice. A streaming service with titles works in , and finding the users nearest to you is still nothing more than the arithmetic in .   All ten nominees   List the ten 2026 Best Picture nominees alphabetically Bugonia , F1 , Frankenstein , Hamnet , Marty Supreme , One Battle After Another , The Secret Agent , Sentimental Value , Sinners , Train Dreams and suppose Mehdi, Norm, and Popcorn rate all ten: (The fourth and ninth entries are the Hamnet and Sinners ratings from before.) Which pair has the most similar taste?   Solution.    Angular distance across all ten nominees.    Pair      Mehdi, Norm  Mehdi, Popcorn  Norm, Popcorn       Blank box in two rows, one for the lengths and dot products of the three ten-dimensional taste vectors and one for the comparison with the two-movie table.      Ten components are a lot to handle by hand, and a real recommender system deals with thousands. The cell below carries out the computation of . Press Evaluate to run it and check the table you just filled in, then edit the ratings and run it again to see whose taste your own vector is closest to.    "
},
{
  "id": "def-skel-angular-distance",
  "level": "2",
  "url": "subsec-skel-data-science.html#def-skel-angular-distance",
  "type": "Definition",
  "number": "3.3.24",
  "title": "Angular Distance and Cosine Similarity.",
  "body": " Angular Distance and Cosine Similarity   Let and be two nonzero vectors. Their angular distance is the angle between them, obtained from , The quantity appearing inside is called the cosine similarity of and . The smaller the angular distance, the more similar the two vectors.   "
},
{
  "id": "fig-skel-taste-vectors-2d",
  "level": "2",
  "url": "subsec-skel-data-science.html#fig-skel-taste-vectors-2d",
  "type": "Figure",
  "number": "3.3.25",
  "title": "",
  "body": " The taste vectors (Mehdi), (Norm), and (Popcorn). The angle is the angular distance between and .     m=(4,5)  n=(5,3)  d=(-4,-2)        \\theta   🤓  😎  🤪  Mehdi  Norm  Popcorn               "
},
{
  "id": "ex-skel-taste-2d",
  "level": "2",
  "url": "subsec-skel-data-science.html#ex-skel-taste-2d",
  "type": "Example",
  "number": "3.3.26",
  "title": "Who should watch a movie together?",
  "body": " Who should watch a movie together?   Using the taste vectors above, rank the three pairs by angular distance.   Solution.    Angular distance between the three taste vectors.    Pair      Mehdi, Norm  Mehdi, Popcorn  Norm, Popcorn       Blank box in two rows, one for the lengths and dot products behind the table and one for the conclusion about which pair has the most similar taste.     "
},
{
  "id": "fig-skel-taste-disagree",
  "level": "2",
  "url": "subsec-skel-data-science.html#fig-skel-taste-disagree",
  "type": "Figure",
  "number": "3.3.28",
  "title": "",
  "body": " Ray, Vera, and Gus. Ray's vector lies along Gus's vector , so their angular distance is , even though Gus handed out far more generous ratings.     r=(2,2)  v=(5,4)  g=(5,5)       😐  🤩  🥳  Ray  Vera  Gus              "
},
{
  "id": "ex-skel-taste-10d",
  "level": "2",
  "url": "subsec-skel-data-science.html#ex-skel-taste-10d",
  "type": "Example",
  "number": "3.3.29",
  "title": "All ten nominees.",
  "body": " All ten nominees   List the ten 2026 Best Picture nominees alphabetically Bugonia , F1 , Frankenstein , Hamnet , Marty Supreme , One Battle After Another , The Secret Agent , Sentimental Value , Sinners , Train Dreams and suppose Mehdi, Norm, and Popcorn rate all ten: (The fourth and ninth entries are the Hamnet and Sinners ratings from before.) Which pair has the most similar taste?   Solution.    Angular distance across all ten nominees.    Pair      Mehdi, Norm  Mehdi, Popcorn  Norm, Popcorn       Blank box in two rows, one for the lengths and dot products of the three ten-dimensional taste vectors and one for the comparison with the two-movie table.     "
},
{
  "id": "subsec-skel-cross-definition",
  "level": "1",
  "url": "subsec-skel-cross-definition.html",
  "type": "Subsection",
  "number": "3.4.1",
  "title": "Definition and Properties of the Cross Product",
  "body": " Definition and Properties of the Cross Product   The Cross Product (First Definition)   Given two vectors and in , the cross product  is the vector defined by where , with , is the angle between and , and is the unit vector orthogonal to both and whose direction is given by the right-hand rule.    The magnitude of is equal to the area of the parallelogram built on the two vectors and , as shown in .   The parallelogram built on the vectors and , with base and height .     u=(2,3)  v=(5,0)        \\mathbf u    \\mathbf v    \\theta               Read the area of that parallelogram off the figure, and compare it with .     Blank box in two rows, one for the area of the parallelogram as base times height and one for the reason the absolute value of the sine is needed.     Area of the Parallelogram        The vector is the unit vector that determines the direction of using the right-hand rule. Note that is orthogonal (perpendicular) to both vectors, as shown in .   The cross product points in the direction of the unit vector , given by the right-hand rule, and is orthogonal to both and ; its length is .     Two equivalent right-hand rules for .    Index Middle Thumb method.   Index finger along u, middle finger along v, thumb along u cross v.     Rotating-fingers method.   Fingers curl from u toward v, thumb points along u cross v.       Parallel Vectors   From , it follows that the cross product of two parallel vectors is zero.       Say why follows, in one line.     Blank workspace for explaining why the cross product of two parallel vectors is the zero vector.     Properties of the Cross Product   If , , and are any vectors and , are scalars, then             Property 4 is the one that has no analogue for the dot product, so prove it.     Blank box in two rows, one for the comparison of the first components of the two cross products and one for the statement in words.      Show that .   Solution.      Blank box in two rows, one for the four-term expansion of the product and one for its simplification.       Computing a cross product using the first definition   Use to compute    , and also ;    , where and is a vector of length lying in the -plane, making an angle of with measured counterclockwise.      Solution.      Blank box in four rows, for i cross j, for j cross i, for the cross product in part two, and for the check against the area of the parallelogram.      "
},
{
  "id": "def-skel-cross-product",
  "level": "2",
  "url": "subsec-skel-cross-definition.html#def-skel-cross-product",
  "type": "Definition",
  "number": "3.4.1",
  "title": "The Cross Product (First Definition).",
  "body": " The Cross Product (First Definition)   Given two vectors and in , the cross product  is the vector defined by where , with , is the angle between and , and is the unit vector orthogonal to both and whose direction is given by the right-hand rule.   "
},
{
  "id": "fig-skel-parallelogram-area",
  "level": "2",
  "url": "subsec-skel-cross-definition.html#fig-skel-parallelogram-area",
  "type": "Figure",
  "number": "3.4.2",
  "title": "",
  "body": " The parallelogram built on the vectors and , with base and height .     u=(2,3)  v=(5,0)        \\mathbf u    \\mathbf v    \\theta              "
},
{
  "id": "fact-skel-parallelogram-area",
  "level": "2",
  "url": "subsec-skel-cross-definition.html#fact-skel-parallelogram-area",
  "type": "Fact",
  "number": "3.4.3",
  "title": "Area of the Parallelogram.",
  "body": " Area of the Parallelogram       "
},
{
  "id": "fig-skel-cross-product-video",
  "level": "2",
  "url": "subsec-skel-cross-definition.html#fig-skel-cross-product-video",
  "type": "Figure",
  "number": "3.4.4",
  "title": "",
  "body": " The cross product points in the direction of the unit vector , given by the right-hand rule, and is orthogonal to both and ; its length is .   "
},
{
  "id": "fig-skel-right-hand-rule-illustration",
  "level": "2",
  "url": "subsec-skel-cross-definition.html#fig-skel-right-hand-rule-illustration",
  "type": "Figure",
  "number": "3.4.5",
  "title": "",
  "body": " Two equivalent right-hand rules for .    Index Middle Thumb method.   Index finger along u, middle finger along v, thumb along u cross v.     Rotating-fingers method.   Fingers curl from u toward v, thumb points along u cross v.     "
},
{
  "id": "fact-skel-parallel-vectors",
  "level": "2",
  "url": "subsec-skel-cross-definition.html#fact-skel-parallel-vectors",
  "type": "Fact",
  "number": "3.4.6",
  "title": "Parallel Vectors.",
  "body": " Parallel Vectors   From , it follows that the cross product of two parallel vectors is zero.      "
},
{
  "id": "thm-skel-cross-properties",
  "level": "2",
  "url": "subsec-skel-cross-definition.html#thm-skel-cross-properties",
  "type": "Theorem",
  "number": "3.4.7",
  "title": "Properties of the Cross Product.",
  "body": " Properties of the Cross Product   If , , and are any vectors and , are scalars, then            "
},
{
  "id": "skel-exercise-cross-identity",
  "level": "2",
  "url": "subsec-skel-cross-definition.html#skel-exercise-cross-identity",
  "type": "Checkpoint",
  "number": "3.4.8",
  "title": "",
  "body": "  Show that .   Solution.      Blank box in two rows, one for the four-term expansion of the product and one for its simplification.     "
},
{
  "id": "ex-skel-cross-geometric",
  "level": "2",
  "url": "subsec-skel-cross-definition.html#ex-skel-cross-geometric",
  "type": "Example",
  "number": "3.4.9",
  "title": "Computing a cross product using the first definition.",
  "body": " Computing a cross product using the first definition   Use to compute    , and also ;    , where and is a vector of length lying in the -plane, making an angle of with measured counterclockwise.      Solution.      Blank box in four rows, for i cross j, for j cross i, for the cross product in part two, and for the check against the area of the parallelogram.     "
},
{
  "id": "subsec-skel-cross-components",
  "level": "1",
  "url": "subsec-skel-cross-components.html",
  "type": "Subsection",
  "number": "3.4.2",
  "title": "Second Definition of the Cross Product",
  "body": " Second Definition of the Cross Product  Writing the vectors in components gives another definition for the cross product.   The Cross Product (Second Definition)   If and , then     One way to remember the second definition of the cross product is to write it as a determinant: where    Computing a cross product   Calculate the cross product if and .   Solution.      Blank box in two rows, one for the determinant computation of the cross product and one for the orthogonality check.       Computing a vector perpendicular to two other vectors   Consider the points , , and . Find a unit vector which is orthogonal to both and .   Solution.      Blank box in four rows, for the two vectors, for their cross product, for the unit normal vector, and for the second unit normal vector.     The unit vector is orthogonal to both and , and hence to the plane through the points , , and .       Computing the area of a triangle   Find the area of the triangle with the vertices , , and . Note that these are the same points that we had in the previous example.   Solution.      Blank box in two rows, one for the area of the parallelogram and one for the area of the triangle.       The Big Picture  The map below gathers the ideas of this section so far on one page: the two definitions of the cross product and what each one tells us. An arrow between two topics means the second builds on the first, and the gold arrows mark a derivation, where a formula follows from the topic behind it.  Every topic on the map is a link to the part of the section where it is covered. For comfortable reading, open the map full size in a new tab .      "
},
{
  "id": "def-skel-cross-components",
  "level": "2",
  "url": "subsec-skel-cross-components.html#def-skel-cross-components",
  "type": "Definition",
  "number": "3.4.10",
  "title": "The Cross Product (Second Definition).",
  "body": " The Cross Product (Second Definition)   If and , then    "
},
{
  "id": "ex-skel-cross-compute",
  "level": "2",
  "url": "subsec-skel-cross-components.html#ex-skel-cross-compute",
  "type": "Example",
  "number": "3.4.11",
  "title": "Computing a cross product.",
  "body": " Computing a cross product   Calculate the cross product if and .   Solution.      Blank box in two rows, one for the determinant computation of the cross product and one for the orthogonality check.     "
},
{
  "id": "ex-skel-perpendicular-vector",
  "level": "2",
  "url": "subsec-skel-cross-components.html#ex-skel-perpendicular-vector",
  "type": "Example",
  "number": "3.4.12",
  "title": "Computing a vector perpendicular to two other vectors.",
  "body": " Computing a vector perpendicular to two other vectors   Consider the points , , and . Find a unit vector which is orthogonal to both and .   Solution.      Blank box in four rows, for the two vectors, for their cross product, for the unit normal vector, and for the second unit normal vector.     The unit vector is orthogonal to both and , and hence to the plane through the points , , and .     "
},
{
  "id": "ex-skel-triangle-area",
  "level": "2",
  "url": "subsec-skel-cross-components.html#ex-skel-triangle-area",
  "type": "Example",
  "number": "3.4.14",
  "title": "Computing the area of a triangle.",
  "body": " Computing the area of a triangle   Find the area of the triangle with the vertices , , and . Note that these are the same points that we had in the previous example.   Solution.      Blank box in two rows, one for the area of the parallelogram and one for the area of the triangle.     "
},
{
  "id": "subsec-skel-true-false",
  "level": "1",
  "url": "subsec-skel-true-false.html",
  "type": "Subsection",
  "number": "3.4.3",
  "title": "True or False?",
  "body": " True or False?   True or False   Let and be two vectors in . Then, is perpendicular to .    Justify your answer.     Blank workspace for justifying the first true or false statement.     True or False   Let and be two standard unit vectors in . Then, .    Justify your answer.     Blank workspace for justifying the second true or false statement.    "
},
{
  "id": "skel-exercise-true-false-1",
  "level": "2",
  "url": "subsec-skel-true-false.html#skel-exercise-true-false-1",
  "type": "Checkpoint",
  "number": "3.4.15",
  "title": "True or False.",
  "body": " True or False   Let and be two vectors in . Then, is perpendicular to .   "
},
{
  "id": "skel-exercise-true-false-2",
  "level": "2",
  "url": "subsec-skel-true-false.html#skel-exercise-true-false-2",
  "type": "Checkpoint",
  "number": "3.4.16",
  "title": "True or False.",
  "body": " True or False   Let and be two standard unit vectors in . Then, .   "
},
{
  "id": "subsec-skel-torque",
  "level": "1",
  "url": "subsec-skel-torque.html",
  "type": "Subsection",
  "number": "3.4.4",
  "title": "*Application: Torque",
  "body": " *Application: Torque   Starred section. This one is for the interested reader. It will not be examined.  One of the well known physical applications of the cross product is torque , the rotational analog of force. A force makes an object accelerate; a torque makes it rotate . How effective a force is at producing rotation depends not only on its magnitude, but also on where it is applied and in what direction . Think of pushing a door: pushing hard near the hinge barely moves it, while a light push at the doorknob swings it open easily. Pushing at the doorknob but toward the hinge does nothing at all. The cross product captures all three scenarios and more.   Torque   Suppose a force is applied at a point whose position vector relative to the axis of rotation is . The torque produced by is the vector       Interactive view of . The force is applied at the head of , and the torque points along the axis of rotation.     Everything we know about the cross product now translates into physics. By , the magnitude of the torque is where is the angle between and , and the direction of is given by the right-hand rule: points along the axis of rotation, and curling the fingers of the right hand from toward gives the sense of the rotation. Torque has units of meter-newtons ( ) in SI.  The quantity in can be grouped in two useful ways, shown in . Write down the two groupings.     Blank box in three rows, for the torque grouped as force times lever arm, for the torque grouped as distance times perpendicular force, and for the reason the two agree.     The two groupings of . In both pictures the axis of rotation passes through , perpendicular to the page, the force is applied at , and is the angle between and ; the two products are equal because each is .    Force times lever arm: .           \\theta      O  P   \\overrightarrow{r}    \\overrightarrow{F}    r_\\perp    r_\\perp = \\|\\overrightarrow{r}\\|\\sin\\theta    \\|\\overrightarrow{\\tau}\\| = r_\\perp\\|\\overrightarrow{F}\\|                   Distance times perpendicular force: .            \\theta     O  P   \\overrightarrow{r}    \\overrightarrow{F}    F_\\perp    F_\\parallel    F_\\parallel \\text{ produces no rotation}    F_\\perp = \\|\\overrightarrow{F}\\|\\sin\\theta    \\|\\overrightarrow{\\tau}\\| = \\|\\overrightarrow{r}\\|F_\\perp                    The first grouping, shown in , says the torque is the force times the lever arm  , the perpendicular distance from the axis to the line along which the force acts. The second, shown in , says it is the distance times , the component of the force perpendicular to ; the parallel component points straight at the axis and produces no rotation.   Zero Torque   By , if is parallel to then : a force directed straight at (or away from) the axis produces no rotation. This is why you cannot open a door by pushing toward its hinge.     Biceps torque   The biceps muscle exerts a vertical force of N on the lower arm, attached at a point cm from the elbow joint (the axis of rotation). Calculate the torque about the elbow when    the forearm is horizontal, and  the forearm makes a angle below the horizontal.     The biceps exerts a 700 N force on the forearm: (a) forearm horizontal, with the muscle attached 5.0 cm from the elbow axis; (b) forearm at 30 below horizontal, with lever arm .    Side-by-side diagrams of an arm. In (a), the forearm is horizontal and a 700 N biceps force acts 5.0 cm from the elbow axis. In (b), the forearm is angled 30 degrees below horizontal, making a 60 degree angle with the vertical, with lever arm R.      Solution.      Blank box in four rows, for the force vector, for the position vector and torque with the forearm horizontal, for the same with the forearm thirty degrees below horizontal, and for the comparison of the two.     The torque of the biceps force about the elbow. When the forearm drops below the horizontal, the angle between and becomes and the lever arm shortens.      "
},
{
  "id": "subsec-skel-torque-3",
  "level": "2",
  "url": "subsec-skel-torque.html#subsec-skel-torque-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "torque "
},
{
  "id": "def-skel-torque",
  "level": "2",
  "url": "subsec-skel-torque.html#def-skel-torque",
  "type": "Definition",
  "number": "3.4.17",
  "title": "Torque.",
  "body": " Torque   Suppose a force is applied at a point whose position vector relative to the axis of rotation is . The torque produced by is the vector    "
},
{
  "id": "fig-skel-int-torque",
  "level": "2",
  "url": "subsec-skel-torque.html#fig-skel-int-torque",
  "type": "Figure",
  "number": "3.4.18",
  "title": "",
  "body": " Interactive view of . The force is applied at the head of , and the torque points along the axis of rotation.   "
},
{
  "id": "fig-skel-torque-two-groupings",
  "level": "2",
  "url": "subsec-skel-torque.html#fig-skel-torque-two-groupings",
  "type": "Figure",
  "number": "3.4.19",
  "title": "",
  "body": " The two groupings of . In both pictures the axis of rotation passes through , perpendicular to the page, the force is applied at , and is the angle between and ; the two products are equal because each is .    Force times lever arm: .           \\theta      O  P   \\overrightarrow{r}    \\overrightarrow{F}    r_\\perp    r_\\perp = \\|\\overrightarrow{r}\\|\\sin\\theta    \\|\\overrightarrow{\\tau}\\| = r_\\perp\\|\\overrightarrow{F}\\|                   Distance times perpendicular force: .            \\theta     O  P   \\overrightarrow{r}    \\overrightarrow{F}    F_\\perp    F_\\parallel    F_\\parallel \\text{ produces no rotation}    F_\\perp = \\|\\overrightarrow{F}\\|\\sin\\theta    \\|\\overrightarrow{\\tau}\\| = \\|\\overrightarrow{r}\\|F_\\perp                   "
},
{
  "id": "subsec-skel-torque-10",
  "level": "2",
  "url": "subsec-skel-torque.html#subsec-skel-torque-10",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "lever arm "
},
{
  "id": "fact-skel-zero-torque",
  "level": "2",
  "url": "subsec-skel-torque.html#fact-skel-zero-torque",
  "type": "Fact",
  "number": "3.4.20",
  "title": "Zero Torque.",
  "body": " Zero Torque   By , if is parallel to then : a force directed straight at (or away from) the axis produces no rotation. This is why you cannot open a door by pushing toward its hinge.   "
},
{
  "id": "ex-skel-biceps-torque",
  "level": "2",
  "url": "subsec-skel-torque.html#ex-skel-biceps-torque",
  "type": "Example",
  "number": "3.4.21",
  "title": "Biceps torque.",
  "body": " Biceps torque   The biceps muscle exerts a vertical force of N on the lower arm, attached at a point cm from the elbow joint (the axis of rotation). Calculate the torque about the elbow when    the forearm is horizontal, and  the forearm makes a angle below the horizontal.     The biceps exerts a 700 N force on the forearm: (a) forearm horizontal, with the muscle attached 5.0 cm from the elbow axis; (b) forearm at 30 below horizontal, with lever arm .    Side-by-side diagrams of an arm. In (a), the forearm is horizontal and a 700 N biceps force acts 5.0 cm from the elbow axis. In (b), the forearm is angled 30 degrees below horizontal, making a 60 degree angle with the vertical, with lever arm R.      Solution.      Blank box in four rows, for the force vector, for the position vector and torque with the forearm horizontal, for the same with the forearm thirty degrees below horizontal, and for the comparison of the two.     The torque of the biceps force about the elbow. When the forearm drops below the horizontal, the angle between and becomes and the lever arm shortens.     "
},
{
  "id": "subsec-skel-circular-motion",
  "level": "1",
  "url": "subsec-skel-circular-motion.html",
  "type": "Subsection",
  "number": "3.4.5",
  "title": "*Application: Circular Motion: Velocity and Angular Velocity",
  "body": " *Application: Circular Motion: Velocity and Angular Velocity    Starred section. This one is for the interested reader. It will not be examined.  A second physical application of the cross product describes the motion of an object travelling in a circle: a rider on a circular track, a ball whirled on a string, a point on a spinning wheel, or the moon on its (nearly circular) orbit. In each case the object turns about a fixed centre, and the natural way to keep track of where it is at time is not by its coordinates and but by the single angle it has swung through. Our goal is to study how the velocity and the rate of change of that angle are related.    A Frame that Turns with the Particle  Let an object move on a circle of radius centred at the origin of the -plane, and let be the angle its position makes with the positive -axis at time , as in . At the point where the particle sits we attach two unit vectors:    , pointing radially outward, away from the centre, and     , perpendicular to and tangent to the circle, pointing in the direction of increasing .      The moving frame at the point : points radially outward and is tangent to the circle. The fixed vectors and are drawn at for comparison; unlike and , they do not turn as the particle moves.    A circle of radius r centred at the origin. A particle sits at a point P on the circle, its position vector making an angle theta of t with the positive x-axis. At P the unit vector r hat points radially outward along the position vector, and the unit vector theta hat is perpendicular to it, tangent to the circle in the counterclockwise direction. The fixed unit vectors i and j are also drawn at P for comparison.              \\theta(t)    P  r   \\hat r(t)    \\hat\\theta(t)   \\hat{\\imath}  \\hat{\\jmath}  +x  +y                Read the components of the moving frame off , and write down the position vector. ( makes the angle with the -axis, and is a quarter turn counterclockwise from it. Then check that , , is right-handed by computing with ; a Pythagorean identity finishes it.)     Blank box in three rows, for the components of the radial unit vector, for the components of the tangential unit vector, and for the position vector together with the cross product that checks the frame is right-handed.     The Moving Frame      The pair , is fixed once and for all, while the pair , rides along with the particle and turns as it goes; this is exactly what makes the second pair convenient.    The Velocity in Circular Motion  Because the particle moves, the angle depends on , and so do the two moving unit vectors. Differentiate the frame, and then the position.     Blank box in four rows, for the derivative of the radial unit vector, for the derivative of the tangential unit vector, for the velocity, and for the explanation that the velocity is purely tangential.     Velocity in Circular Motion   whose -component is called the tangential component of the velocity . It is positive when the particle turns counterclockwise and negative when it turns clockwise.    Angular Speed   The angular speed of the particle is the magnitude of the rate of change of its angle, measured in radians per second. By , the speed of the particle and its angular speed are related by     It is worth seeing where comes from geometrically, without any differentiation of unit vectors. shows the particle moving from to through a small angle . Recover from that picture.     Blank box in three rows, for the exact chord length, for the limit that produces the speed, and for the limiting direction of the chord.     The displacement is the chord subtending the angle . For small the chord is nearly the arc, , and its direction approaches that of the tangent line, along which points.    Two position vectors of equal length r are drawn from the centre of a dashed circle, separated by a small angle delta theta. The chord delta r joins the tip of the first to the tip of the second. A dashed tangent line touches the circle at the first point, and the velocity arrow at that point lies along it.            \\Delta\\theta      \\overrightarrow{r}(t)    \\overrightarrow{r}(t+\\Delta t)    \\Delta\\overrightarrow{r}    \\overrightarrow{v}(t)    \\text{tangent line}     \\|\\Delta\\overrightarrow{r}\\| = 2r\\sin\\tfrac{\\Delta\\theta}{2} \\approx r\\,\\Delta\\theta                    Angular Velocity as a Vector  So far the rate of turning has been a number, . But a rotation has a direction as well as a rate: the plane of the circle can be tilted any which way, and the particle can go around it either way. Both pieces of information can be carried by a single vector, provided we point it along the axis of rotation rather than along the motion.   Angular Velocity Vector   For an object moving in a circle in the -plane about the origin, the angular velocity vector is directed along the axis of rotation. Its SI units are , and the angular speed of is its magnitude, .    The sign of records which way the object goes around, and the right-hand rule turns that sign into a direction in space: curl the fingers of your right hand in the direction of the motion and your thumb points along . The two cases are shown in .   The angular velocity vector points along the axis of rotation, in the direction given by the right-hand rule: up the -axis for counterclockwise motion (left), down it for clockwise motion (right). Note that is not tangent to the orbit the velocity is.    Two panels showing a particle on a circular orbit in the horizontal plane, drawn in an oblique view with the z-axis vertical. In the left panel the particle circulates counterclockwise as seen from above and the angular velocity vector points up along the positive z-direction. In the right panel the particle circulates clockwise and the angular velocity vector points down along the negative z-direction. In both panels the velocity is tangent to the orbit.     orbA(t) = (2.2*cos(t), 0.75*sin(t))  orbB(t) = (7.4 + 2.2*cos(t), 0.75*sin(t))             \\overrightarrow{\\omega}   +z  O   \\overrightarrow{r}    \\overrightarrow{v}    \\omega_z = \\dfrac{d\\theta}{dt} > 0    \\text{counterclockwise:}\\;\\; \\overrightarrow{\\omega} \\text{ points along } +\\hat{k}             \\overrightarrow{\\omega}   +z  O   \\overrightarrow{r}    \\overrightarrow{v}    \\omega_z = \\dfrac{d\\theta}{dt} < 0    \\text{clockwise:}\\;\\; \\overrightarrow{\\omega} \\text{ points along } -\\hat{k}                      Velocity as a Cross Product  We now have two vectors attached to the motion: the angular velocity , along the axis, and the position , in the plane of the circle. The velocity is perpendicular to both, which is precisely the job of the cross product.   Velocity and Angular Velocity   For an object in circular motion about the origin,     Verify .     Blank box in two rows, one for the cross product of k hat with r hat and one for the verification that omega cross r is the velocity.    The geometry of the cross product delivers all three features of the velocity at once. Fill them in from , with no computation.     Blank box in three labelled rows, for the magnitude, the direction, and the sense of the velocity read off the cross product.    There is a bonus. A piece of running along the axis is parallel to and so contributes nothing to the cross product, since . Consequently remains true when is measured from any point on the axis of rotation, not just from the centre of the circle.   The velocity of a particle in circular motion is . Because and are perpendicular, the speed is , and the right-hand rule places tangent to the orbit in the direction of travel.    A circular orbit in the horizontal plane drawn in an oblique view, with the z-axis vertical. The angular velocity vector points straight up along the z-axis from the centre O. The position vector runs from O out to the particle on the orbit, and the velocity vector at the particle is tangent to the orbit, equal to the cross product of the angular velocity with the position vector.     orb(t) = (2.6*cos(t), 0.9*sin(t))            \\overrightarrow{\\omega} = \\dfrac{d\\theta}{dt}\\,\\hat{k}   +z  O   \\overrightarrow{r} = r\\,\\hat r    \\overrightarrow{v} = \\overrightarrow{\\omega}\\times\\overrightarrow{r}                   Examples   Angular velocity from an angle function   A particle moves in a circle of radius centred at the origin of the -plane; at it is on the positive -axis. The angle it makes with the positive -axis is , where and are positive constants.    Find the angular velocity vector.  Find the velocity vector, in polar coordinates.  At what time is the angular velocity zero?   In which direction does the angular velocity point for , and for ?      Solution.      Blank box in five rows, for the rate of change of the angle, the angular velocity vector, the velocity vector, the time at which the angular velocity vanishes, and the direction before and after that time.       A turntable   A record turntable spins at revolutions per minute, counterclockwise when viewed from above. Take the axis of rotation to be the -axis, with the turntable lying in the -plane, distances in meters.    Find the angular velocity vector .   Find the velocity of the point of the record at , and its speed.      Solution.      Blank box in three rows, for the angular speed and angular velocity vector, for the velocity of the point, and for the speed together with its check.       A carousel   A carousel turns clockwise when viewed from above, making one complete turn every seconds. Taking the axis of rotation as the -axis, find the angular velocity vector, and the velocity of a horse located at meters.   Solution.      Blank box in three rows, for the angular speed and angular velocity vector, for the velocity of the horse, and for the check on its direction.       "
},
{
  "id": "fig-skel-polar-frame",
  "level": "2",
  "url": "subsec-skel-circular-motion.html#fig-skel-polar-frame",
  "type": "Figure",
  "number": "3.4.24",
  "title": "",
  "body": " The moving frame at the point : points radially outward and is tangent to the circle. The fixed vectors and are drawn at for comparison; unlike and , they do not turn as the particle moves.    A circle of radius r centred at the origin. A particle sits at a point P on the circle, its position vector making an angle theta of t with the positive x-axis. At P the unit vector r hat points radially outward along the position vector, and the unit vector theta hat is perpendicular to it, tangent to the circle in the counterclockwise direction. The fixed unit vectors i and j are also drawn at P for comparison.              \\theta(t)    P  r   \\hat r(t)    \\hat\\theta(t)   \\hat{\\imath}  \\hat{\\jmath}  +x  +y               "
},
{
  "id": "skel-summary-circular-velocity-2",
  "level": "2",
  "url": "subsec-skel-circular-motion.html#skel-summary-circular-velocity-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "tangential component of the velocity "
},
{
  "id": "def-skel-angular-speed",
  "level": "2",
  "url": "subsec-skel-circular-motion.html#def-skel-angular-speed",
  "type": "Definition",
  "number": "3.4.25",
  "title": "Angular Speed.",
  "body": " Angular Speed   The angular speed of the particle is the magnitude of the rate of change of its angle, measured in radians per second. By , the speed of the particle and its angular speed are related by    "
},
{
  "id": "fig-skel-circular-chord",
  "level": "2",
  "url": "subsec-skel-circular-motion.html#fig-skel-circular-chord",
  "type": "Figure",
  "number": "3.4.26",
  "title": "",
  "body": " The displacement is the chord subtending the angle . For small the chord is nearly the arc, , and its direction approaches that of the tangent line, along which points.    Two position vectors of equal length r are drawn from the centre of a dashed circle, separated by a small angle delta theta. The chord delta r joins the tip of the first to the tip of the second. A dashed tangent line touches the circle at the first point, and the velocity arrow at that point lies along it.            \\Delta\\theta      \\overrightarrow{r}(t)    \\overrightarrow{r}(t+\\Delta t)    \\Delta\\overrightarrow{r}    \\overrightarrow{v}(t)    \\text{tangent line}     \\|\\Delta\\overrightarrow{r}\\| = 2r\\sin\\tfrac{\\Delta\\theta}{2} \\approx r\\,\\Delta\\theta                 "
},
{
  "id": "def-skel-angular-velocity",
  "level": "2",
  "url": "subsec-skel-circular-motion.html#def-skel-angular-velocity",
  "type": "Definition",
  "number": "3.4.27",
  "title": "Angular Velocity Vector.",
  "body": " Angular Velocity Vector   For an object moving in a circle in the -plane about the origin, the angular velocity vector is directed along the axis of rotation. Its SI units are , and the angular speed of is its magnitude, .   "
},
{
  "id": "fig-skel-angular-velocity-sign",
  "level": "2",
  "url": "subsec-skel-circular-motion.html#fig-skel-angular-velocity-sign",
  "type": "Figure",
  "number": "3.4.28",
  "title": "",
  "body": " The angular velocity vector points along the axis of rotation, in the direction given by the right-hand rule: up the -axis for counterclockwise motion (left), down it for clockwise motion (right). Note that is not tangent to the orbit the velocity is.    Two panels showing a particle on a circular orbit in the horizontal plane, drawn in an oblique view with the z-axis vertical. In the left panel the particle circulates counterclockwise as seen from above and the angular velocity vector points up along the positive z-direction. In the right panel the particle circulates clockwise and the angular velocity vector points down along the negative z-direction. In both panels the velocity is tangent to the orbit.     orbA(t) = (2.2*cos(t), 0.75*sin(t))  orbB(t) = (7.4 + 2.2*cos(t), 0.75*sin(t))             \\overrightarrow{\\omega}   +z  O   \\overrightarrow{r}    \\overrightarrow{v}    \\omega_z = \\dfrac{d\\theta}{dt} > 0    \\text{counterclockwise:}\\;\\; \\overrightarrow{\\omega} \\text{ points along } +\\hat{k}             \\overrightarrow{\\omega}   +z  O   \\overrightarrow{r}    \\overrightarrow{v}    \\omega_z = \\dfrac{d\\theta}{dt} < 0    \\text{clockwise:}\\;\\; \\overrightarrow{\\omega} \\text{ points along } -\\hat{k}                   "
},
{
  "id": "fact-skel-velocity-cross-product",
  "level": "2",
  "url": "subsec-skel-circular-motion.html#fact-skel-velocity-cross-product",
  "type": "Fact",
  "number": "3.4.29",
  "title": "Velocity and Angular Velocity.",
  "body": " Velocity and Angular Velocity   For an object in circular motion about the origin,    "
},
{
  "id": "fig-skel-omega-cross-r",
  "level": "2",
  "url": "subsec-skel-circular-motion.html#fig-skel-omega-cross-r",
  "type": "Figure",
  "number": "3.4.30",
  "title": "",
  "body": " The velocity of a particle in circular motion is . Because and are perpendicular, the speed is , and the right-hand rule places tangent to the orbit in the direction of travel.    A circular orbit in the horizontal plane drawn in an oblique view, with the z-axis vertical. The angular velocity vector points straight up along the z-axis from the centre O. The position vector runs from O out to the particle on the orbit, and the velocity vector at the particle is tangent to the orbit, equal to the cross product of the angular velocity with the position vector.     orb(t) = (2.6*cos(t), 0.9*sin(t))            \\overrightarrow{\\omega} = \\dfrac{d\\theta}{dt}\\,\\hat{k}   +z  O   \\overrightarrow{r} = r\\,\\hat r    \\overrightarrow{v} = \\overrightarrow{\\omega}\\times\\overrightarrow{r}                "
},
{
  "id": "ex-skel-angular-velocity",
  "level": "2",
  "url": "subsec-skel-circular-motion.html#ex-skel-angular-velocity",
  "type": "Example",
  "number": "3.4.31",
  "title": "Angular velocity from an angle function.",
  "body": " Angular velocity from an angle function   A particle moves in a circle of radius centred at the origin of the -plane; at it is on the positive -axis. The angle it makes with the positive -axis is , where and are positive constants.    Find the angular velocity vector.  Find the velocity vector, in polar coordinates.  At what time is the angular velocity zero?   In which direction does the angular velocity point for , and for ?      Solution.      Blank box in five rows, for the rate of change of the angle, the angular velocity vector, the velocity vector, the time at which the angular velocity vanishes, and the direction before and after that time.     "
},
{
  "id": "ex-skel-turntable",
  "level": "2",
  "url": "subsec-skel-circular-motion.html#ex-skel-turntable",
  "type": "Example",
  "number": "3.4.32",
  "title": "A turntable.",
  "body": " A turntable   A record turntable spins at revolutions per minute, counterclockwise when viewed from above. Take the axis of rotation to be the -axis, with the turntable lying in the -plane, distances in meters.    Find the angular velocity vector .   Find the velocity of the point of the record at , and its speed.      Solution.      Blank box in three rows, for the angular speed and angular velocity vector, for the velocity of the point, and for the speed together with its check.     "
},
{
  "id": "skel-exercise-carousel-velocity",
  "level": "2",
  "url": "subsec-skel-circular-motion.html#skel-exercise-carousel-velocity",
  "type": "Checkpoint",
  "number": "3.4.33",
  "title": "A carousel.",
  "body": " A carousel   A carousel turns clockwise when viewed from above, making one complete turn every seconds. Taking the axis of rotation as the -axis, find the angular velocity vector, and the velocity of a horse located at meters.   Solution.      Blank box in three rows, for the angular speed and angular velocity vector, for the velocity of the horse, and for the check on its direction.     "
},
{
  "id": "subsec-skel-parametric-equations",
  "level": "1",
  "url": "subsec-skel-parametric-equations.html",
  "type": "Subsection",
  "number": "3.5.1",
  "title": "Parametric Equations",
  "body": " Parametric Equations  Imagine that you would like to describe the motion of an object whose motion is confined to a plane. If you know how its Cartesian coordinates, and , change as time passes, you will be able to draw a curve that represents the trajectory of its motion, as shown in . Mathematically, we will need two equations to demonstrate how the - and -coordinates evolve in time , which are known as the parametric equations .   Parametric Equations   If and are given as functions of a third variable , called a parameter , by then the points trace out a curve in the plane, called a parametric curve . The equations and are the parametric equations of the curve.     A point moves in the plane. As time passes, its coordinates and change, and the point traces out the trajectory of the motion.     The trajectory of a moving point whose coordinates are given by the parametric equations , .     f(t)=(0.62*t*cos(t), 0.62*t*sin(t))        (x,y)=(f(t),\\,g(t))                 As an example, consider and . Fill in , plot the seven points on the grid below, and join them.   Points on the curve ,                    Empty coordinate grid running from negative four to four horizontally and negative one to ten vertically, for plotting the seven points from the table and joining them.     Blank box in two rows, one for eliminating the parameter and one for naming the curve and the direction in which it is traced.     The parametric curve , : the points from the table appear first, and then the moving point traces out the parabola in the direction of increasing . Use it to check your sketch.    As our second example, consider the equation of the circle centered at with unit radius,   Here, we would like to parametrize and in terms of a single parameter , as in , in such a way that by varying the value of we can reconstruct the circle . Find such a pair.     Blank box in two rows, one for the trigonometric identity and the resulting parametrization and one for the interval of the parameter and the verification.     The Unit Circle       Parametrizing the unit circle: as increases from to , the point travels counterclockwise around the circle, passing through the marked points at , , , and .     Parametrizing the unit circle by , , . A generic point of the circle corresponds to the parameter value .     c(t)=(cos(t), sin(t))            t=0    t=\\frac{\\pi}{2}    t=\\pi    t=\\frac{3\\pi}{2}    (x,y)=(\\cos(t_0),\\,\\sin(t_0))    t_0                      Question   Can you think of another way to write a parametric form of the circle ?     Blank workspace for a second parametrization of the unit circle.      "
},
{
  "id": "subsec-skel-parametric-equations-2",
  "level": "2",
  "url": "subsec-skel-parametric-equations.html#subsec-skel-parametric-equations-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "parametric equations "
},
{
  "id": "def-skel-parametric-equations",
  "level": "2",
  "url": "subsec-skel-parametric-equations.html#def-skel-parametric-equations",
  "type": "Definition",
  "number": "3.5.1",
  "title": "Parametric Equations.",
  "body": " Parametric Equations   If and are given as functions of a third variable , called a parameter , by then the points trace out a curve in the plane, called a parametric curve . The equations and are the parametric equations of the curve.   "
},
{
  "id": "fig-skel-parametric-motion-video",
  "level": "2",
  "url": "subsec-skel-parametric-equations.html#fig-skel-parametric-motion-video",
  "type": "Figure",
  "number": "3.5.2",
  "title": "",
  "body": " A point moves in the plane. As time passes, its coordinates and change, and the point traces out the trajectory of the motion.   "
},
{
  "id": "fig-skel-parametric-motion",
  "level": "2",
  "url": "subsec-skel-parametric-equations.html#fig-skel-parametric-motion",
  "type": "Figure",
  "number": "3.5.3",
  "title": "",
  "body": " The trajectory of a moving point whose coordinates are given by the parametric equations , .     f(t)=(0.62*t*cos(t), 0.62*t*sin(t))        (x,y)=(f(t),\\,g(t))                "
},
{
  "id": "table-skel-parabola-points",
  "level": "2",
  "url": "subsec-skel-parametric-equations.html#table-skel-parabola-points",
  "type": "Table",
  "number": "3.5.4",
  "title": "Points on the curve <span class=\"process-math\">\\(x=t\\text{,}\\)<\/span> <span class=\"process-math\">\\(y=t^2\\)<\/span>",
  "body": " Points on the curve ,                "
},
{
  "id": "fig-skel-parabola-param-video",
  "level": "2",
  "url": "subsec-skel-parametric-equations.html#fig-skel-parabola-param-video",
  "type": "Figure",
  "number": "3.5.5",
  "title": "",
  "body": " The parametric curve , : the points from the table appear first, and then the moving point traces out the parabola in the direction of increasing . Use it to check your sketch.   "
},
{
  "id": "fig-skel-unit-circle-param-video",
  "level": "2",
  "url": "subsec-skel-parametric-equations.html#fig-skel-unit-circle-param-video",
  "type": "Figure",
  "number": "3.5.6",
  "title": "",
  "body": " Parametrizing the unit circle: as increases from to , the point travels counterclockwise around the circle, passing through the marked points at , , , and .   "
},
{
  "id": "fig-skel-unit-circle-param",
  "level": "2",
  "url": "subsec-skel-parametric-equations.html#fig-skel-unit-circle-param",
  "type": "Figure",
  "number": "3.5.7",
  "title": "",
  "body": " Parametrizing the unit circle by , , . A generic point of the circle corresponds to the parameter value .     c(t)=(cos(t), sin(t))            t=0    t=\\frac{\\pi}{2}    t=\\pi    t=\\frac{3\\pi}{2}    (x,y)=(\\cos(t_0),\\,\\sin(t_0))    t_0                    "
},
{
  "id": "skel-question-another-parametrization",
  "level": "2",
  "url": "subsec-skel-parametric-equations.html#skel-question-another-parametrization",
  "type": "Checkpoint",
  "number": "3.5.8",
  "title": "Question.",
  "body": " Question   Can you think of another way to write a parametric form of the circle ?     Blank workspace for a second parametrization of the unit circle.     "
},
{
  "id": "subsec-skel-parametrizing-examples",
  "level": "1",
  "url": "subsec-skel-parametrizing-examples.html",
  "type": "Subsection",
  "number": "3.5.2",
  "title": "Some Examples of Parametrizing Curves",
  "body": " Some Examples of Parametrizing Curves   Parametrizing Curves   Find the parametric equations corresponding to the following curves.    The line segment connecting the two points and .  The ellipse .  The circle of radius centered at .     Solution.      Blank box in three labelled rows, one for each of the three parametrizations together with its verification.    Now sketch the three curves on the grids below, marking the point reached at and the direction of increasing on each.     Empty coordinate grid for part A, for sketching the segment from zero comma one to one comma zero.     Empty coordinate grid for part B, running from negative three to three horizontally and negative four to four vertically, for sketching the ellipse.     Empty coordinate grid for part C, running from negative one to five horizontally and negative two and a half to two and a half vertically, for sketching the shifted circle.      The three videos below trace the curves out. Use them to check your sketches and, in particular, the directions you marked.   Part A: the line segment from to .     Part B: the ellipse , traced counterclockwise, with the points at , , , and marked.     Part C: the circle of radius centered at .    "
},
{
  "id": "ex-skel-parametrizing-curves",
  "level": "2",
  "url": "subsec-skel-parametrizing-examples.html#ex-skel-parametrizing-curves",
  "type": "Example",
  "number": "3.5.9",
  "title": "Parametrizing Curves.",
  "body": " Parametrizing Curves   Find the parametric equations corresponding to the following curves.    The line segment connecting the two points and .  The ellipse .  The circle of radius centered at .     Solution.      Blank box in three labelled rows, one for each of the three parametrizations together with its verification.    Now sketch the three curves on the grids below, marking the point reached at and the direction of increasing on each.     Empty coordinate grid for part A, for sketching the segment from zero comma one to one comma zero.     Empty coordinate grid for part B, running from negative three to three horizontally and negative four to four vertically, for sketching the ellipse.     Empty coordinate grid for part C, running from negative one to five horizontally and negative two and a half to two and a half vertically, for sketching the shifted circle.     "
},
{
  "id": "fig-skel-segment-param-video",
  "level": "2",
  "url": "subsec-skel-parametrizing-examples.html#fig-skel-segment-param-video",
  "type": "Figure",
  "number": "3.5.10",
  "title": "",
  "body": " Part A: the line segment from to .   "
},
{
  "id": "fig-skel-ellipse-param-video",
  "level": "2",
  "url": "subsec-skel-parametrizing-examples.html#fig-skel-ellipse-param-video",
  "type": "Figure",
  "number": "3.5.11",
  "title": "",
  "body": " Part B: the ellipse , traced counterclockwise, with the points at , , , and marked.   "
},
{
  "id": "fig-skel-shifted-circle-param-video",
  "level": "2",
  "url": "subsec-skel-parametrizing-examples.html#fig-skel-shifted-circle-param-video",
  "type": "Figure",
  "number": "3.5.12",
  "title": "",
  "body": " Part C: the circle of radius centered at .   "
},
{
  "id": "subsec-skel-projectile-motion",
  "level": "1",
  "url": "subsec-skel-projectile-motion.html",
  "type": "Subsection",
  "number": "3.5.3",
  "title": "*Projectile Motion",
  "body": " *Projectile Motion   Starred section. This one is for the interested reader. It will not be examined.  A type of parametric equation you may have already seen is the equation of motion for a projectile. Here the parameter is time, and gives the position of the projectile at time .  Recall two basic facts about motion in one dimension from your introductory physics course. For motion along a straight line at constant speed , the position is For motion with uniform acceleration , the position is   Now consider an object moving under the influence of gravity alone, ignoring air resistance. Write down its equations of motion.     Blank box in three rows, for the components of the initial velocity, for the horizontal equation of motion, and for the vertical equation of motion.     Equations of Motion for a Projectile   where is the initial speed, is the launch angle, and is the acceleration due to gravity.   Now eliminate the parameter to find the trajectory.     Blank box in three rows, for the time solved from the horizontal equation, for the substitution that gives y in terms of x, and for the name of the resulting curve.    Differentiating the equations of motion gives the velocity of the projectile. Write down its two components, and use them to say what happens at the apex.     Blank box in three rows, for the two velocity components, for the reason the horizontal component is constant, and for what happens at the apex.     The velocity of a projectile at five instants along its parabolic path. The horizontal component stays constant while the vertical component changes under the constant downward acceleration ; at the apex the vertical component is zero.     f(x) = 0.14*x*(10 - x)    0      \\overrightarrow{a} = \\overrightarrow{g} = -g\\hat{\\jmath}        \\theta  \\overrightarrow{v}_0  \\overrightarrow{v}_{x0}  \\overrightarrow{v}_{y0}      \\overrightarrow{v}  \\overrightarrow{v}_x  \\overrightarrow{v}_y    \\overrightarrow{v}   \\overrightarrow{v}_y = 0 \\text{ at this point}      \\overrightarrow{v}_x  \\overrightarrow{v}_y  \\overrightarrow{v}      \\overrightarrow{v}_x  \\overrightarrow{v}_y  \\overrightarrow{v}                              A projectile launched from the origin traces out its parabolic trajectory. The horizontal velocity component is constant, while the vertical component shrinks to zero at the apex and then grows in the downward direction as the projectile falls.     Projectiles on an Inclined Plane   A particle is launched from a point on an inclined plane and travels in the vertical plane that contains the line of greatest slope through . The plane makes an angle with the horizontal, and the particle leaves with initial speed at an elevation to the horizontal. Taking the origin at with horizontal and vertical axes and neglecting air resistance, the trajectory is the projectile parabola Let be the point where the particle meets the plane again, and let be the range measured along the plane , so that . Work through the tasks below to find the range on the plane, the maximum range for a given , and the time of flight, and then to read off the corresponding results when the particle is fired down the plane.   A particle projected up the plane with speed at elevation , striking the incline (angle ) at after travelling a range along the slope.     f(x) = 1.2*x - 0.1*x^2         \\beta  \\theta    O  P  M  v_0  R  R\\sin\\beta  R\\cos\\beta  \\text{inclined plane}                        Since lies on the trajectory, substitute these coordinates into the parabola and cancel a factor of to show that      Blank workspace for substituting the coordinates of P into the trajectory and cancelling the factor of R.        Rearrange the relation from the previous task to isolate , and use to obtain the range up the plane       Blank box in two rows, one for collecting the term containing R and one for solving for R.        Using the identity , rewrite the range as For a fixed launch speed , deduce the elevation that maximizes , and show that the maximum range up the plane is      Blank box in three rows, for the rewritten range, for the elevation that maximizes it, and for the maximum range itself.      With , , and held constant, only varies, and it is largest when it equals . Afterwards use .      The horizontal distance to the foot of is covered at the constant horizontal speed . Using , show that the time of flight is      Blank workspace for deriving the time of flight from the horizontal distance and speed.        When the particle is projected down the plane, the geometry is the same with replaced by . Write down the range, maximum range, and time of flight down the inclined plane.     Blank box in four rows, for the range down the plane, the maximum range down the plane, the time of flight down the plane, and a comparison with the results up the plane.       The maximum range up the plane occurs when . Rearrange that condition into the form , and interpret each side geometrically: one is the angle the launch direction makes above the incline , the other the angle it makes below the vertical . What does their being equal say about the direction of projection for maximum range?     Blank workspace for interpreting the condition for maximum range up the inclined plane.      "
},
{
  "id": "fig-skel-projectile-velocity",
  "level": "2",
  "url": "subsec-skel-projectile-motion.html#fig-skel-projectile-velocity",
  "type": "Figure",
  "number": "3.5.13",
  "title": "",
  "body": " The velocity of a projectile at five instants along its parabolic path. The horizontal component stays constant while the vertical component changes under the constant downward acceleration ; at the apex the vertical component is zero.     f(x) = 0.14*x*(10 - x)    0      \\overrightarrow{a} = \\overrightarrow{g} = -g\\hat{\\jmath}        \\theta  \\overrightarrow{v}_0  \\overrightarrow{v}_{x0}  \\overrightarrow{v}_{y0}      \\overrightarrow{v}  \\overrightarrow{v}_x  \\overrightarrow{v}_y    \\overrightarrow{v}   \\overrightarrow{v}_y = 0 \\text{ at this point}      \\overrightarrow{v}_x  \\overrightarrow{v}_y  \\overrightarrow{v}      \\overrightarrow{v}_x  \\overrightarrow{v}_y  \\overrightarrow{v}                            "
},
{
  "id": "fig-skel-projectile-motion-video",
  "level": "2",
  "url": "subsec-skel-projectile-motion.html#fig-skel-projectile-motion-video",
  "type": "Figure",
  "number": "3.5.14",
  "title": "",
  "body": " A projectile launched from the origin traces out its parabolic trajectory. The horizontal velocity component is constant, while the vertical component shrinks to zero at the apex and then grows in the downward direction as the projectile falls.   "
},
{
  "id": "activity-skel-projectile-incline",
  "level": "2",
  "url": "subsec-skel-projectile-motion.html#activity-skel-projectile-incline",
  "type": "Activity",
  "number": "3.5.3.1",
  "title": "Projectiles on an Inclined Plane.",
  "body": " Projectiles on an Inclined Plane   A particle is launched from a point on an inclined plane and travels in the vertical plane that contains the line of greatest slope through . The plane makes an angle with the horizontal, and the particle leaves with initial speed at an elevation to the horizontal. Taking the origin at with horizontal and vertical axes and neglecting air resistance, the trajectory is the projectile parabola Let be the point where the particle meets the plane again, and let be the range measured along the plane , so that . Work through the tasks below to find the range on the plane, the maximum range for a given , and the time of flight, and then to read off the corresponding results when the particle is fired down the plane.   A particle projected up the plane with speed at elevation , striking the incline (angle ) at after travelling a range along the slope.     f(x) = 1.2*x - 0.1*x^2         \\beta  \\theta    O  P  M  v_0  R  R\\sin\\beta  R\\cos\\beta  \\text{inclined plane}                        Since lies on the trajectory, substitute these coordinates into the parabola and cancel a factor of to show that      Blank workspace for substituting the coordinates of P into the trajectory and cancelling the factor of R.        Rearrange the relation from the previous task to isolate , and use to obtain the range up the plane       Blank box in two rows, one for collecting the term containing R and one for solving for R.        Using the identity , rewrite the range as For a fixed launch speed , deduce the elevation that maximizes , and show that the maximum range up the plane is      Blank box in three rows, for the rewritten range, for the elevation that maximizes it, and for the maximum range itself.      With , , and held constant, only varies, and it is largest when it equals . Afterwards use .      The horizontal distance to the foot of is covered at the constant horizontal speed . Using , show that the time of flight is      Blank workspace for deriving the time of flight from the horizontal distance and speed.        When the particle is projected down the plane, the geometry is the same with replaced by . Write down the range, maximum range, and time of flight down the inclined plane.     Blank box in four rows, for the range down the plane, the maximum range down the plane, the time of flight down the plane, and a comparison with the results up the plane.       The maximum range up the plane occurs when . Rearrange that condition into the form , and interpret each side geometrically: one is the angle the launch direction makes above the incline , the other the angle it makes below the vertical . What does their being equal say about the direction of projection for maximum range?     Blank workspace for interpreting the condition for maximum range up the inclined plane.     "
},
{
  "id": "subsec-skel-intersection-collision",
  "level": "1",
  "url": "subsec-skel-intersection-collision.html",
  "type": "Subsection",
  "number": "3.5.4",
  "title": "*Intersection Points versus Collision Points",
  "body": " *Intersection Points versus Collision Points   Starred section. This one is for the interested reader. It will not be examined.  A parametrization carries more information than the curve it traces: it also records when the moving point visits each place on the curve. Because of this, there are two different questions we can ask about two parametric curves thought of as the trajectories of two particles.   Intersection Points and Collision Points   A point is an intersection point of the two curves if lies on both curves; that is, if there are parameter values and , not necessarily equal , with   A point is a collision point of the two particles if both particles are at at the same time; that is, if there is a single value of with     An intersection point is a statement about the two paths : they cross, like two roads on a map. A collision point is a statement about the two motions : the cars are at the crossroads at the same instant.  Say how the two definitions differ when you set up the equations, and how they are related.     Blank box in three rows, for the equations that give intersection points, for the equations that give collision points, and for the implication between the two.    In the next two examples the two paths are always the same: the parabola and the line , which meet at the two points and . Only the schedule of the second particle will change.   The paths cross, but the particles never meet   Two particles move in the plane with position vectors Find all intersection points of their paths, and all collision points of the particles.   Solution.      Blank box in three rows, for the two paths after eliminating the parameter, for the collision equations, and for the times at which each particle reaches each crossing.       The particles and move simultaneously. Their paths cross at and , but the clock shows that the two particles are never at either crossing at the same time.     The parabola and the line intersect at and . At each of these points the two particles arrive at different times, so neither point is a collision point.    The parabola and the line drawn on the same axes, crossing at the points and .     r1(t) = (t, t^2)  r2(t) = (-t, 2 - t)       C_1    C_2      (-1,1)       (2,4)                    The same paths, a different schedule now they collide   Keep the first particle, but re-schedule the second one: Find the intersection points of the paths and the collision points of the particles.   Solution.      Blank box in three rows, for the paths, for the collision computation, and for what happens at the other crossing.     Empty coordinate grid running from negative four to four horizontally and negative two to six vertically, for drawing the parabola and the line and marking the collision point.       With the second particle follows the same line as before, but on a different schedule. Use it to check which crossing is the collision, and when it happens.     Every Collision Is an Intersection, but Not Conversely  If two particles collide at , then certainly lies on both paths, so every collision point is an intersection point. The converse fails: the paths may cross at a point that the two particles visit at different times. Changing the parametrization of a curve does not move the curve, but it can create or destroy collisions.     Keep . Find a parametrization of the line for which the two particles collide at both intersection points.     Blank box in two rows, one for the new parametrization of the line and one for the collision equations it produces.      Try to arrange that the second particle has the same -coordinate as the first one at every time .    "
},
{
  "id": "def-skel-intersection-collision",
  "level": "2",
  "url": "subsec-skel-intersection-collision.html#def-skel-intersection-collision",
  "type": "Definition",
  "number": "3.5.16",
  "title": "Intersection Points and Collision Points.",
  "body": " Intersection Points and Collision Points   A point is an intersection point of the two curves if lies on both curves; that is, if there are parameter values and , not necessarily equal , with   A point is a collision point of the two particles if both particles are at at the same time; that is, if there is a single value of with    "
},
{
  "id": "ex-skel-no-collision",
  "level": "2",
  "url": "subsec-skel-intersection-collision.html#ex-skel-no-collision",
  "type": "Example",
  "number": "3.5.17",
  "title": "The paths cross, but the particles never meet.",
  "body": " The paths cross, but the particles never meet   Two particles move in the plane with position vectors Find all intersection points of their paths, and all collision points of the particles.   Solution.      Blank box in three rows, for the two paths after eliminating the parameter, for the collision equations, and for the times at which each particle reaches each crossing.     "
},
{
  "id": "fig-skel-no-collision-video",
  "level": "2",
  "url": "subsec-skel-intersection-collision.html#fig-skel-no-collision-video",
  "type": "Figure",
  "number": "3.5.18",
  "title": "",
  "body": " The particles and move simultaneously. Their paths cross at and , but the clock shows that the two particles are never at either crossing at the same time.   "
},
{
  "id": "fig-skel-no-collision",
  "level": "2",
  "url": "subsec-skel-intersection-collision.html#fig-skel-no-collision",
  "type": "Figure",
  "number": "3.5.19",
  "title": "",
  "body": " The parabola and the line intersect at and . At each of these points the two particles arrive at different times, so neither point is a collision point.    The parabola and the line drawn on the same axes, crossing at the points and .     r1(t) = (t, t^2)  r2(t) = (-t, 2 - t)       C_1    C_2      (-1,1)       (2,4)                  "
},
{
  "id": "ex-skel-collision",
  "level": "2",
  "url": "subsec-skel-intersection-collision.html#ex-skel-collision",
  "type": "Example",
  "number": "3.5.20",
  "title": "The same paths, a different schedule—now they collide.",
  "body": " The same paths, a different schedule now they collide   Keep the first particle, but re-schedule the second one: Find the intersection points of the paths and the collision points of the particles.   Solution.      Blank box in three rows, for the paths, for the collision computation, and for what happens at the other crossing.     Empty coordinate grid running from negative four to four horizontally and negative two to six vertically, for drawing the parabola and the line and marking the collision point.     "
},
{
  "id": "fig-skel-collision-video",
  "level": "2",
  "url": "subsec-skel-intersection-collision.html#fig-skel-collision-video",
  "type": "Figure",
  "number": "3.5.21",
  "title": "",
  "body": " With the second particle follows the same line as before, but on a different schedule. Use it to check which crossing is the collision, and when it happens.   "
},
{
  "id": "skel-insight-collision-vs-intersection",
  "level": "2",
  "url": "subsec-skel-intersection-collision.html#skel-insight-collision-vs-intersection",
  "type": "Insight",
  "number": "3.5.22",
  "title": "Every Collision Is an Intersection, but Not Conversely.",
  "body": " Every Collision Is an Intersection, but Not Conversely  If two particles collide at , then certainly lies on both paths, so every collision point is an intersection point. The converse fails: the paths may cross at a point that the two particles visit at different times. Changing the parametrization of a curve does not move the curve, but it can create or destroy collisions.  "
},
{
  "id": "skel-checkpoint-collision",
  "level": "2",
  "url": "subsec-skel-intersection-collision.html#skel-checkpoint-collision",
  "type": "Checkpoint",
  "number": "3.5.23",
  "title": "",
  "body": "  Keep . Find a parametrization of the line for which the two particles collide at both intersection points.     Blank box in two rows, one for the new parametrization of the line and one for the collision equations it produces.      Try to arrange that the second particle has the same -coordinate as the first one at every time .   "
},
{
  "id": "subsec-skel-lines-vector-eq",
  "level": "1",
  "url": "subsec-skel-lines-vector-eq.html",
  "type": "Subsection",
  "number": "3.6.1",
  "title": "Vector Equation for a Line in Space",
  "body": " Vector Equation for a Line in Space  Consider a line that passes through the point and is parallel to the vector , as in . Write down the vector equation of that line.     Blank box in two rows, one for the displacement from P zero to P and one for the resulting vector equation of the line.     The line through parallel to . For any point on the line, the vector is parallel to .    A three dimensional coordinate system with a blue line passing through two labelled points. The point P zero equals x zero comma y zero comma z zero sits higher on the line, and the point P equals x comma y comma z sits lower. A magenta vector from P zero to P lies along the line, and a separate magenta vector v below the line points in the same direction, illustrating that the vector P zero P is parallel to v.       Vector Equation of a Line       lets you move and and slide the parameter to see the point travel along the line.    The line . Drag or to move the line, and change to move the point along it.     "
},
{
  "id": "fig-skel-lines-vector-eq",
  "level": "2",
  "url": "subsec-skel-lines-vector-eq.html#fig-skel-lines-vector-eq",
  "type": "Figure",
  "number": "3.6.1",
  "title": "",
  "body": " The line through parallel to . For any point on the line, the vector is parallel to .    A three dimensional coordinate system with a blue line passing through two labelled points. The point P zero equals x zero comma y zero comma z zero sits higher on the line, and the point P equals x comma y comma z sits lower. A magenta vector from P zero to P lies along the line, and a separate magenta vector v below the line points in the same direction, illustrating that the vector P zero P is parallel to v.     "
},
{
  "id": "fig-skel-lines-vector-eq-interactive",
  "level": "2",
  "url": "subsec-skel-lines-vector-eq.html#fig-skel-lines-vector-eq-interactive",
  "type": "Figure",
  "number": "3.6.2",
  "title": "",
  "body": " The line . Drag or to move the line, and change to move the point along it.   "
},
{
  "id": "subsec-skel-lines-parametric",
  "level": "1",
  "url": "subsec-skel-lines-parametric.html",
  "type": "Subsection",
  "number": "3.6.2",
  "title": "Parametric Equations for a Line",
  "body": " Parametric Equations for a Line  The vector equation can be interpreted as the following parametric equations, where :   When none of is zero, each parametric equation can be solved for ; equating the three expressions eliminates and gives the standard equations (also called the symmetric equations ) of the line: If one of the components of is zero, say , that coordinate stays constant along the line, and the standard equations are written as .   The line through two points   Find the vector equation, the parametric equations and the standard equations of the line that passes through the points and .   Solution.      Blank box in four rows, for the direction vector, for the vector equation of the line, for its parametric equations, and for its standard equations.     Empty three-dimensional coordinate axes, with the value two marked on the x axis and one on the y axis, for sketching the line through the two given points.      "
},
{
  "id": "subsec-skel-lines-parametric-3",
  "level": "2",
  "url": "subsec-skel-lines-parametric.html#subsec-skel-lines-parametric-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "standard equations symmetric equations "
},
{
  "id": "ex-skel-lines-two-points",
  "level": "2",
  "url": "subsec-skel-lines-parametric.html#ex-skel-lines-two-points",
  "type": "Example",
  "number": "3.6.3",
  "title": "The line through two points.",
  "body": " The line through two points   Find the vector equation, the parametric equations and the standard equations of the line that passes through the points and .   Solution.      Blank box in four rows, for the direction vector, for the vector equation of the line, for its parametric equations, and for its standard equations.     Empty three-dimensional coordinate axes, with the value two marked on the x axis and one on the y axis, for sketching the line through the two given points.     "
},
{
  "id": "subsec-skel-lines-distance",
  "level": "1",
  "url": "subsec-skel-lines-distance.html",
  "type": "Subsection",
  "number": "3.6.3",
  "title": "The Distance from a Point to a Line",
  "body": " The Distance from a Point to a Line  Our goal is to find the distance of the point from the line , as shown in . Derive a formula for it.     Blank box in two rows, one for the distance read off the right triangle and one for the same distance written with a cross product.     Distance from a Point to a Line       The distance of the point from the line is , where is any point on the line.              S    P    L    \\theta    \\|\\overrightarrow{PS}\\|\\left|\\sin\\theta\\right|    \\mathbf v                   Distance from a point to a line   Calculate the distance between the point and the line with the vector equation , .   Solution.      Blank box in three rows, for the direction vector together with a point on the line and the vector P S, for their cross product, and for the distance.      "
},
{
  "id": "fig-skel-lines-dist-line",
  "level": "2",
  "url": "subsec-skel-lines-distance.html#fig-skel-lines-dist-line",
  "type": "Figure",
  "number": "3.6.4",
  "title": "",
  "body": " The distance of the point from the line is , where is any point on the line.              S    P    L    \\theta    \\|\\overrightarrow{PS}\\|\\left|\\sin\\theta\\right|    \\mathbf v                 "
},
{
  "id": "ex-skel-lines-distance",
  "level": "2",
  "url": "subsec-skel-lines-distance.html#ex-skel-lines-distance",
  "type": "Example",
  "number": "3.6.5",
  "title": "Distance from a point to a line.",
  "body": " Distance from a point to a line   Calculate the distance between the point and the line with the vector equation , .   Solution.      Blank box in three rows, for the direction vector together with a point on the line and the vector P S, for their cross product, and for the distance.     "
},
{
  "id": "subsec-skel-planes-equation",
  "level": "1",
  "url": "subsec-skel-planes-equation.html",
  "type": "Subsection",
  "number": "3.6.4",
  "title": "Equation of a Plane in Space",
  "body": " Equation of a Plane in Space  Let us assume that we have computed the normal vector to a plane and that we have a point on the plane. A normal vector is perpendicular to the plane and hence perpendicular to any vector lying in it. Denoting an arbitrary point of the plane by , as in , this gives    The normal vector to a plane is perpendicular to all the vectors in the plane.    A parallelogram represents a plane seen in perspective. A red vector n points straight up from a point P zero on the plane, and a blue vector lies in the plane from P zero to another point P. A small right angle marker at P zero shows that the two vectors are perpendicular.      Turn into an equation in , , and .     Blank box in three rows, for the point-normal form of the equation of a plane, for its standard form, and for the value of the constant D.     Equation of a Plane   equivalently Notice that the coefficients of , , and in the standard form are the components of the normal vector.    Finding the equation of a plane   Find an equation of the plane through the point with normal vector . Find the intercepts and sketch the plane.   Solution.      Blank box in two rows, one for the equation of the plane and one for its three intercepts.     Empty three-dimensional coordinate axes with tick values marked, for sketching the part of the plane lying in the first octant.      "
},
{
  "id": "fig-skel-planes-normal",
  "level": "2",
  "url": "subsec-skel-planes-equation.html#fig-skel-planes-normal",
  "type": "Figure",
  "number": "3.6.6",
  "title": "",
  "body": " The normal vector to a plane is perpendicular to all the vectors in the plane.    A parallelogram represents a plane seen in perspective. A red vector n points straight up from a point P zero on the plane, and a blue vector lies in the plane from P zero to another point P. A small right angle marker at P zero shows that the two vectors are perpendicular.     "
},
{
  "id": "ex-skel-planes-equation",
  "level": "2",
  "url": "subsec-skel-planes-equation.html#ex-skel-planes-equation",
  "type": "Example",
  "number": "3.6.7",
  "title": "Finding the equation of a plane.",
  "body": " Finding the equation of a plane   Find an equation of the plane through the point with normal vector . Find the intercepts and sketch the plane.   Solution.      Blank box in two rows, one for the equation of the plane and one for its three intercepts.     Empty three-dimensional coordinate axes with tick values marked, for sketching the part of the plane lying in the first octant.     "
},
{
  "id": "subsec-skel-planes-intersection",
  "level": "1",
  "url": "subsec-skel-planes-intersection.html",
  "type": "Subsection",
  "number": "3.6.5",
  "title": "Lines of Intersection",
  "body": " Lines of Intersection  Suppose we would like to find the line of intersection of two planes with normal vectors and , as in . To write down the equation of we need a direction vector for it, and the two normal vectors are enough to produce one.  Explain why, and write down .     Blank box in three rows, for the relation of each normal vector to the line of intersection, for the direction vector itself, and for the condition under which it is nonzero.     Direction of the Line of Intersection       The direction vector of the line.    Two planes intersect inside a three dimensional box: a horizontal blue plane and a slanted pink plane, meeting at an oblique angle rather than a right angle. The line where the planes meet is drawn in black, with one point on it marked. No vectors are drawn.       The line of intersection of two planes   Find the parametric equations of the line of intersection of the two planes and .   Solution.      Blank box in four rows, for the two normal vectors, for their cross product, for a point common to both planes, and for the parametric equations of the line of intersection.      "
},
{
  "id": "fig-skel-planes-intersection",
  "level": "2",
  "url": "subsec-skel-planes-intersection.html#fig-skel-planes-intersection",
  "type": "Figure",
  "number": "3.6.8",
  "title": "",
  "body": " The direction vector of the line.    Two planes intersect inside a three dimensional box: a horizontal blue plane and a slanted pink plane, meeting at an oblique angle rather than a right angle. The line where the planes meet is drawn in black, with one point on it marked. No vectors are drawn.     "
},
{
  "id": "ex-skel-planes-intersection",
  "level": "2",
  "url": "subsec-skel-planes-intersection.html#ex-skel-planes-intersection",
  "type": "Example",
  "number": "3.6.9",
  "title": "The line of intersection of two planes.",
  "body": " The line of intersection of two planes   Find the parametric equations of the line of intersection of the two planes and .   Solution.      Blank box in four rows, for the two normal vectors, for their cross product, for a point common to both planes, and for the parametric equations of the line of intersection.     "
},
{
  "id": "subsec-skel-planes-distance",
  "level": "1",
  "url": "subsec-skel-planes-distance.html",
  "type": "Subsection",
  "number": "3.6.6",
  "title": "Distance of a Point from a Plane",
  "body": " Distance of a Point from a Plane  Our goal here is to find the distance of the point from a plane, given a point on the plane and the normal vector , as shown in . Derive a formula for it.     Blank box in two rows, one for the length of the projection written out and one for the simplified distance formula.     Distance from a point to a plane       The distance of the point from the plane is the magnitude of the projection of onto the normal vector . The corner mark records that the dashed segment meets the plane at a right angle, so it is parallel to .    A parallelogram represents a plane seen in perspective. From a point P on the plane, a blue normal vector n points straight up and a green vector points up and to the right to a point S above the plane. A dashed dark red segment drops vertically from S to the plane; its length d is the distance from S to the plane, which equals the magnitude of the projection of P S onto n. A small square corner mark where the dashed segment meets the plane shows that the segment is perpendicular to the plane, and a grey dashed segment on the plane joins P to the foot of that drop.       Distance from a point to a plane   Find the distance from the point to the plane with equation .   Solution.      Blank box in three rows, for the normal vector and a point on the plane, for the vector P S and its dot product with the normal, and for the distance.       Shortest distance from a point to a plane   Find the shortest distance from the point to the plane .   Solution.      Blank box in four rows, for the normal vector and a point on the plane, for the vector P S and its dot product with the normal, for the distance, and for the point of the plane closest to S.      "
},
{
  "id": "fig-skel-planes-distance",
  "level": "2",
  "url": "subsec-skel-planes-distance.html#fig-skel-planes-distance",
  "type": "Figure",
  "number": "3.6.10",
  "title": "",
  "body": " The distance of the point from the plane is the magnitude of the projection of onto the normal vector . The corner mark records that the dashed segment meets the plane at a right angle, so it is parallel to .    A parallelogram represents a plane seen in perspective. From a point P on the plane, a blue normal vector n points straight up and a green vector points up and to the right to a point S above the plane. A dashed dark red segment drops vertically from S to the plane; its length d is the distance from S to the plane, which equals the magnitude of the projection of P S onto n. A small square corner mark where the dashed segment meets the plane shows that the segment is perpendicular to the plane, and a grey dashed segment on the plane joins P to the foot of that drop.     "
},
{
  "id": "ex-skel-planes-distance",
  "level": "2",
  "url": "subsec-skel-planes-distance.html#ex-skel-planes-distance",
  "type": "Example",
  "number": "3.6.11",
  "title": "Distance from a point to a plane.",
  "body": " Distance from a point to a plane   Find the distance from the point to the plane with equation .   Solution.      Blank box in three rows, for the normal vector and a point on the plane, for the vector P S and its dot product with the normal, and for the distance.     "
},
{
  "id": "ex-skel-planes-distance-shortest",
  "level": "2",
  "url": "subsec-skel-planes-distance.html#ex-skel-planes-distance-shortest",
  "type": "Example",
  "number": "3.6.12",
  "title": "Shortest distance from a point to a plane.",
  "body": " Shortest distance from a point to a plane   Find the shortest distance from the point to the plane .   Solution.      Blank box in four rows, for the normal vector and a point on the plane, for the vector P S and its dot product with the normal, for the distance, and for the point of the plane closest to S.     "
},
{
  "id": "subsec-skel-parabola",
  "level": "1",
  "url": "subsec-skel-parabola.html",
  "type": "Subsection",
  "number": "3.7.1",
  "title": "Parabola",
  "body": " Parabola    A parabola is the set of points in a plane that are equidistant from a fixed point (the focus ) and a fixed line (the directrix ).    The standard equation follows from that definition and nothing else. Choose coordinates that make the picture symmetric: put the focus at and the directrix at , as in . Derive the standard form.     Blank box in three rows, for the equidistance condition, for the equation after squaring, and for the standard form of the parabola.     The Standard Parabola   The vertex is at the origin, the focus at , and the directrix is the line ; the vertex sits halfway between them. If the curve opens downward, and interchanging the roles of and gives the sideways parabola     The parabola . The point is equidistant from the focus and the directrix .     pval = 0.6  f(x) = x^2\/(4*pval)  xP = 1.9       \\text{directrix: } y=-p   \\text{Focus }(0,p)   \\text{vertex}    P      x^2 = 4py                 Animation: as moves along the parabola, its distance to the focus always equals its distance to the directrix.     From equation to focus and directrix   Find the focus and the directrix of .   Solution.      Blank box in three rows, for completing the square, for the value of p and the vertex, and for the focus and directrix.     Empty coordinate grid running from negative one half to two and a half horizontally and negative one and a quarter to one vertically, for sketching the parabola of the example with its focus and directrix.       From focus and directrix to equation (a sideways parabola)   Find the equation of the parabola whose focus is and whose directrix is the vertical line . In which direction does it open?   Solution.      Blank box in two rows, one for the equidistance condition squared and expanded and one for the equation, the direction of opening, and the value of p.     Empty coordinate grid running from negative three to five and a half horizontally and negative five to five vertically, for sketching the sideways parabola with its focus and vertical directrix.      "
},
{
  "id": "def-skel-parabola",
  "level": "2",
  "url": "subsec-skel-parabola.html#def-skel-parabola",
  "type": "Definition",
  "number": "3.7.1",
  "title": "",
  "body": "  A parabola is the set of points in a plane that are equidistant from a fixed point (the focus ) and a fixed line (the directrix ).   "
},
{
  "id": "fig-skel-parabola-def",
  "level": "2",
  "url": "subsec-skel-parabola.html#fig-skel-parabola-def",
  "type": "Figure",
  "number": "3.7.2",
  "title": "",
  "body": " The parabola . The point is equidistant from the focus and the directrix .     pval = 0.6  f(x) = x^2\/(4*pval)  xP = 1.9       \\text{directrix: } y=-p   \\text{Focus }(0,p)   \\text{vertex}    P      x^2 = 4py               "
},
{
  "id": "vid-skel-parabola-focus",
  "level": "2",
  "url": "subsec-skel-parabola.html#vid-skel-parabola-focus",
  "type": "Figure",
  "number": "3.7.3",
  "title": "",
  "body": " Animation: as moves along the parabola, its distance to the focus always equals its distance to the directrix.   "
},
{
  "id": "ex-skel-parabola-1",
  "level": "2",
  "url": "subsec-skel-parabola.html#ex-skel-parabola-1",
  "type": "Example",
  "number": "3.7.4",
  "title": "From equation to focus and directrix.",
  "body": " From equation to focus and directrix   Find the focus and the directrix of .   Solution.      Blank box in three rows, for completing the square, for the value of p and the vertex, and for the focus and directrix.     Empty coordinate grid running from negative one half to two and a half horizontally and negative one and a quarter to one vertically, for sketching the parabola of the example with its focus and directrix.     "
},
{
  "id": "ex-skel-parabola-2",
  "level": "2",
  "url": "subsec-skel-parabola.html#ex-skel-parabola-2",
  "type": "Example",
  "number": "3.7.5",
  "title": "From focus and directrix to equation (a sideways parabola).",
  "body": " From focus and directrix to equation (a sideways parabola)   Find the equation of the parabola whose focus is and whose directrix is the vertical line . In which direction does it open?   Solution.      Blank box in two rows, one for the equidistance condition squared and expanded and one for the equation, the direction of opening, and the value of p.     Empty coordinate grid running from negative three to five and a half horizontally and negative five to five vertically, for sketching the sideways parabola with its focus and vertical directrix.     "
},
{
  "id": "subsec-skel-ellipse",
  "level": "1",
  "url": "subsec-skel-ellipse.html",
  "type": "Subsection",
  "number": "3.7.2",
  "title": "Ellipse",
  "body": " Ellipse    An ellipse is the set of points in a plane the sum of whose distances from two fixed points and (the foci ) is constant.     The Standard Ellipse  An ellipse centred at the origin with its foci on the -axis has the standard form The segment joining and is the semi-major axis , the segment joining and is the semi-minor axis , and the foci satisfy .    An ellipse with foci and . Each slanted segment from to a focus has length .     aa = 3.2  bb = 2.2  cc = sqrt(aa^2 - bb^2)  E(x,y) = x^2\/aa^2 + y^2\/bb^2         a  a      F_1(c,0)  F_2(-c,0)   (0,b)  (0,-b)  (a,0)  (-a,0)  \\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1                Animation: as travels around the ellipse, the sum of its distances to the two foci stays fixed at .    Where do the formulas for come from? Two evaluations of do all the work. Carry them out.     Blank box in three rows, for the sum of the focal radii at the vertex, for the right triangle at the co-vertex, and for the reason the relation between a, b, and c carries a minus sign.     Focal Relation for the Ellipse       Animation: deriving the formula for . Sliding to the vertex shows the constant equals ; sliding it to the co-vertex builds the right triangle giving .     Horizontal ellipse   Sketch the graph of and locate the foci.   Solution.      Blank box in three rows, for the standard form of the ellipse, for the semi-axes and the direction of the major axis, and for c and the foci.     Empty coordinate grid running from negative three and a half to three and a half horizontally and negative two and a half to two and a half vertically, for sketching the horizontal ellipse and its foci.       Animation: in practice, put the equation in standard form and read off the larger denominator; then is the semi-major axis, measured from the center to a vertex.     A vertical ellipse (foci on the -axis)   Sketch the graph of and locate the foci.   Solution.      Blank box in three rows, for the standard form, for the semi-axes and the direction of the major axis, and for c and the foci.     Empty coordinate grid running from negative five to five horizontally and negative six to six vertically, for sketching the vertical ellipse and its foci.      "
},
{
  "id": "def-skel-ellipse",
  "level": "2",
  "url": "subsec-skel-ellipse.html#def-skel-ellipse",
  "type": "Definition",
  "number": "3.7.6",
  "title": "",
  "body": "  An ellipse is the set of points in a plane the sum of whose distances from two fixed points and (the foci ) is constant.   "
},
{
  "id": "skel-summary-ellipse-2",
  "level": "2",
  "url": "subsec-skel-ellipse.html#skel-summary-ellipse-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "semi-major axis semi-minor axis "
},
{
  "id": "fig-skel-ellipse-def",
  "level": "2",
  "url": "subsec-skel-ellipse.html#fig-skel-ellipse-def",
  "type": "Figure",
  "number": "3.7.7",
  "title": "",
  "body": " An ellipse with foci and . Each slanted segment from to a focus has length .     aa = 3.2  bb = 2.2  cc = sqrt(aa^2 - bb^2)  E(x,y) = x^2\/aa^2 + y^2\/bb^2         a  a      F_1(c,0)  F_2(-c,0)   (0,b)  (0,-b)  (a,0)  (-a,0)  \\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1              "
},
{
  "id": "vid-skel-ellipse-sum",
  "level": "2",
  "url": "subsec-skel-ellipse.html#vid-skel-ellipse-sum",
  "type": "Figure",
  "number": "3.7.8",
  "title": "",
  "body": " Animation: as travels around the ellipse, the sum of its distances to the two foci stays fixed at .   "
},
{
  "id": "vid-skel-ellipse-formula-a",
  "level": "2",
  "url": "subsec-skel-ellipse.html#vid-skel-ellipse-formula-a",
  "type": "Figure",
  "number": "3.7.9",
  "title": "",
  "body": " Animation: deriving the formula for . Sliding to the vertex shows the constant equals ; sliding it to the co-vertex builds the right triangle giving .   "
},
{
  "id": "ex-skel-ellipse-1",
  "level": "2",
  "url": "subsec-skel-ellipse.html#ex-skel-ellipse-1",
  "type": "Example",
  "number": "3.7.10",
  "title": "Horizontal ellipse.",
  "body": " Horizontal ellipse   Sketch the graph of and locate the foci.   Solution.      Blank box in three rows, for the standard form of the ellipse, for the semi-axes and the direction of the major axis, and for c and the foci.     Empty coordinate grid running from negative three and a half to three and a half horizontally and negative two and a half to two and a half vertically, for sketching the horizontal ellipse and its foci.     "
},
{
  "id": "vid-skel-ellipse-find-a",
  "level": "2",
  "url": "subsec-skel-ellipse.html#vid-skel-ellipse-find-a",
  "type": "Figure",
  "number": "3.7.11",
  "title": "",
  "body": " Animation: in practice, put the equation in standard form and read off the larger denominator; then is the semi-major axis, measured from the center to a vertex.   "
},
{
  "id": "ex-skel-ellipse-2",
  "level": "2",
  "url": "subsec-skel-ellipse.html#ex-skel-ellipse-2",
  "type": "Example",
  "number": "3.7.12",
  "title": "A vertical ellipse (foci on the <span class=\"process-math\">\\(y\\)<\/span>-axis).",
  "body": " A vertical ellipse (foci on the -axis)   Sketch the graph of and locate the foci.   Solution.      Blank box in three rows, for the standard form, for the semi-axes and the direction of the major axis, and for c and the foci.     Empty coordinate grid running from negative five to five horizontally and negative six to six vertically, for sketching the vertical ellipse and its foci.     "
},
{
  "id": "subsec-skel-hyperbola",
  "level": "1",
  "url": "subsec-skel-hyperbola.html",
  "type": "Subsection",
  "number": "3.7.3",
  "title": "Hyperbola",
  "body": " Hyperbola    A hyperbola is the set of points in a plane the difference of whose distances from two fixed points and (the foci ) is constant.     The Standard Hyperbola  A hyperbola centred at the origin with its foci on the -axis has the standard form Its vertices are , the foci satisfy , and the asymptotes are .    A hyperbola opening left and right, with vertices , foci , and asymptotes .     aa = 2  bb = 1.6  cc = sqrt(aa^2 + bb^2)  H(x,y) = x^2\/aa^2 - y^2\/bb^2         y=\\tfrac{b}{a}x  y=-\\tfrac{b}{a}x      F_1(c,0)  F_2(-c,0)      V_1  V_2  \\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1                Animation: as moves along a branch, the absolute difference of its distances to the foci stays fixed at , while the branch hugs its asymptotes.    The formulas for arise exactly as they did for the ellipse, with sums replaced by differences. Work them out.     Blank box in three rows, for the difference of the focal radii at the vertex, for the right triangle in the central box, and for the contrast with the ellipse.     Focal Relation for the Hyperbola       Animation: deriving the formula for . Sliding to the vertex shows the constant equals ; the central box then builds the right triangle giving .    The same box explains the asymptotes. Show where they come from.     Blank box in four rows, for solving the standard equation for y, for the limiting lines, for the reason the branches never meet the asymptotes, and for the slopes in the vertical case.     The central box has half-width and half-height . Its diagonals, extended, are exactly the asymptotes: the diagonal to the corner has run and rise , hence slope .     aa = 2  bb = 1.6  H(x,y) = x^2\/aa^2 - y^2\/bb^2                       (a,b)  a  b  y=\\tfrac{b}{a}x  y=-\\tfrac{b}{a}x  \\text{central box}                   Horizontal hyperbola   Find the foci and asymptotes of the hyperbola and sketch its graph.   Solution.      Blank box in three rows, for the standard form, for a, b and the direction of opening, and for c, the foci and the asymptotes.     Empty coordinate grid running from negative nine to nine horizontally and negative eight to eight vertically, for sketching the horizontal hyperbola with its central box and asymptotes.       Animation: in practice, put the equation in standard form and read off the denominator under the positive term; then is measured along the transverse axis, from the center to a vertex.     A vertical hyperbola (opens up and down)   Find the vertices, foci, and asymptotes of and sketch its graph.   Solution.      Blank box in three rows, for the standard form, for a, b and the vertices, and for c, the foci and the asymptotes.     Empty coordinate grid running from negative nine to nine horizontally and negative eight to eight vertically, for sketching the vertical hyperbola with its central box and asymptotes.      "
},
{
  "id": "def-skel-hyperbola",
  "level": "2",
  "url": "subsec-skel-hyperbola.html#def-skel-hyperbola",
  "type": "Definition",
  "number": "3.7.13",
  "title": "",
  "body": "  A hyperbola is the set of points in a plane the difference of whose distances from two fixed points and (the foci ) is constant.   "
},
{
  "id": "fig-skel-hyperbola-def",
  "level": "2",
  "url": "subsec-skel-hyperbola.html#fig-skel-hyperbola-def",
  "type": "Figure",
  "number": "3.7.14",
  "title": "",
  "body": " A hyperbola opening left and right, with vertices , foci , and asymptotes .     aa = 2  bb = 1.6  cc = sqrt(aa^2 + bb^2)  H(x,y) = x^2\/aa^2 - y^2\/bb^2         y=\\tfrac{b}{a}x  y=-\\tfrac{b}{a}x      F_1(c,0)  F_2(-c,0)      V_1  V_2  \\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1              "
},
{
  "id": "vid-skel-hyperbola-diff",
  "level": "2",
  "url": "subsec-skel-hyperbola.html#vid-skel-hyperbola-diff",
  "type": "Figure",
  "number": "3.7.15",
  "title": "",
  "body": " Animation: as moves along a branch, the absolute difference of its distances to the foci stays fixed at , while the branch hugs its asymptotes.   "
},
{
  "id": "vid-skel-hyperbola-formula-a",
  "level": "2",
  "url": "subsec-skel-hyperbola.html#vid-skel-hyperbola-formula-a",
  "type": "Figure",
  "number": "3.7.16",
  "title": "",
  "body": " Animation: deriving the formula for . Sliding to the vertex shows the constant equals ; the central box then builds the right triangle giving .   "
},
{
  "id": "fig-skel-hyperbola-box",
  "level": "2",
  "url": "subsec-skel-hyperbola.html#fig-skel-hyperbola-box",
  "type": "Figure",
  "number": "3.7.17",
  "title": "",
  "body": " The central box has half-width and half-height . Its diagonals, extended, are exactly the asymptotes: the diagonal to the corner has run and rise , hence slope .     aa = 2  bb = 1.6  H(x,y) = x^2\/aa^2 - y^2\/bb^2                       (a,b)  a  b  y=\\tfrac{b}{a}x  y=-\\tfrac{b}{a}x  \\text{central box}                 "
},
{
  "id": "ex-skel-hyperbola-1",
  "level": "2",
  "url": "subsec-skel-hyperbola.html#ex-skel-hyperbola-1",
  "type": "Example",
  "number": "3.7.18",
  "title": "Horizontal hyperbola.",
  "body": " Horizontal hyperbola   Find the foci and asymptotes of the hyperbola and sketch its graph.   Solution.      Blank box in three rows, for the standard form, for a, b and the direction of opening, and for c, the foci and the asymptotes.     Empty coordinate grid running from negative nine to nine horizontally and negative eight to eight vertically, for sketching the horizontal hyperbola with its central box and asymptotes.     "
},
{
  "id": "vid-skel-hyperbola-find-a",
  "level": "2",
  "url": "subsec-skel-hyperbola.html#vid-skel-hyperbola-find-a",
  "type": "Figure",
  "number": "3.7.19",
  "title": "",
  "body": " Animation: in practice, put the equation in standard form and read off the denominator under the positive term; then is measured along the transverse axis, from the center to a vertex.   "
},
{
  "id": "ex-skel-hyperbola-2",
  "level": "2",
  "url": "subsec-skel-hyperbola.html#ex-skel-hyperbola-2",
  "type": "Example",
  "number": "3.7.20",
  "title": "A vertical hyperbola (opens up and down).",
  "body": " A vertical hyperbola (opens up and down)   Find the vertices, foci, and asymptotes of and sketch its graph.   Solution.      Blank box in three rows, for the standard form, for a, b and the vertices, and for c, the foci and the asymptotes.     Empty coordinate grid running from negative nine to nine horizontally and negative eight to eight vertically, for sketching the vertical hyperbola with its central box and asymptotes.     "
},
{
  "id": "subsec-skel-app-reflector",
  "level": "1",
  "url": "subsec-skel-app-reflector.html",
  "type": "Subsection",
  "number": "3.7.4",
  "title": "*Application: Parabolic Reflectors",
  "body": " *Application: Parabolic Reflectors   Starred section. This one is for the interested reader. It will not be examined.  Satellite dishes, radio telescopes, headlights, and solar cookers are all parabolic in cross-section, and for one reason: a parabola has a reflection property . Every ray travelling parallel to the axis of the parabola reflects off the curve and passes through the focus . Run the argument backwards and a source placed at the focus emits a perfectly parallel beam which is why a headlight is shaped this way too.  This is not a coincidence of the shape; it follows from the equidistance definition ( ). For the tangent at the point has slope , and a short computation shows that the incoming vertical ray and the segment from that point to make equal angles with the normal. The law of reflection then sends every such ray straight to the focus, so that is where the receiver goes.   A parabolic dish. Rays arriving parallel to the axis (orange) reflect off the dish (red) and all converge on the focus, where the receiver sits.     pval = 0.6  f(x) = x^2\/(4*pval)               \\text{focus (receiver)}  \\text{incoming parallel rays}               Animation: parallel rays strike the dish at different points and all reflect through the single focus.     Placing the receiver   A satellite dish has a parabolic cross-section that is feet wide and foot deep at its center. How far from the vertex should the receiver be mounted?   Solution.      Blank box in three rows, for a point on the rim of the dish, for the value of p, and for the position of the receiver.      "
},
{
  "id": "subsec-skel-app-reflector-3",
  "level": "2",
  "url": "subsec-skel-app-reflector.html#subsec-skel-app-reflector-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "reflection property "
},
{
  "id": "fig-skel-parabola-reflector",
  "level": "2",
  "url": "subsec-skel-app-reflector.html#fig-skel-parabola-reflector",
  "type": "Figure",
  "number": "3.7.21",
  "title": "",
  "body": " A parabolic dish. Rays arriving parallel to the axis (orange) reflect off the dish (red) and all converge on the focus, where the receiver sits.     pval = 0.6  f(x) = x^2\/(4*pval)               \\text{focus (receiver)}  \\text{incoming parallel rays}             "
},
{
  "id": "vid-skel-parabolic-reflector",
  "level": "2",
  "url": "subsec-skel-app-reflector.html#vid-skel-parabolic-reflector",
  "type": "Figure",
  "number": "3.7.22",
  "title": "",
  "body": " Animation: parallel rays strike the dish at different points and all reflect through the single focus.   "
},
{
  "id": "ex-skel-app-reflector",
  "level": "2",
  "url": "subsec-skel-app-reflector.html#ex-skel-app-reflector",
  "type": "Example",
  "number": "3.7.23",
  "title": "Placing the receiver.",
  "body": " Placing the receiver   A satellite dish has a parabolic cross-section that is feet wide and foot deep at its center. How far from the vertex should the receiver be mounted?   Solution.      Blank box in three rows, for a point on the rim of the dish, for the value of p, and for the position of the receiver.     "
},
{
  "id": "subsec-skel-app-whisper",
  "level": "1",
  "url": "subsec-skel-app-whisper.html",
  "type": "Subsection",
  "number": "3.7.5",
  "title": "*Application: Whispering Galleries",
  "body": " *Application: Whispering Galleries   Starred section. This one is for the interested reader. It will not be examined.  An ellipse has a reflection property of its own: a ray leaving one focus reflects off the ellipse and passes through the other focus. In a room whose ceiling is a half-ellipse the dome of St. Paul's Cathedral, or Statuary Hall in the U.S. Capitol a whisper released at one focus is gathered up by the whole ceiling and delivered to a listener standing at the other focus, while people in between hear nothing.  The constant-sum definition ( ) explains why it works so well. Every path from one focus to the wall and on to the other focus has the same total length, no matter where it strikes. So the reflected sound does not merely arrive at the far focus: it arrives from every direction at the same instant , in phase, and the pieces reinforce one another instead of smearing out. That is what makes a whisper audible across the room.  Write down that common length, and say why the phrase in phase is the key to the effect.     Blank box in two rows, one for the common length of every reflected path and one for why arriving in phase matters.     The interior of St. Paul's Cathedral beneath Wren's dome. Hand-coloured aquatint by Thomas Rowlandson and Augustus Pugin, from Ackermann's Microcosm of London (1809). Public domain, via The Metropolitan Museum of Art .    A hand-coloured aquatint from 1809 showing the interior of Saint Paul's Cathedral, looking up toward the great dome above the crossing, with small figures of visitors walking the marble floor below.      A whispering gallery seen from above. Five sound paths leave the speaker at one focus, bounce off the elliptical wall, and all arrive at the listener at the other focus. Each path has the same total length .     aa = 3.2  bb = 2.2  cc = sqrt(aa^2 - bb^2)  E(x,y) = x^2\/aa^2 + y^2\/bb^2  Px(t) = aa*cos(t)  Py(t) = bb*sin(t)                 F_2  \\text{speaker}   F_1  \\text{listener}                Animation: sound leaves one focus in many directions, reflects off the wall, and reconverges at the other focus every path the same length .     Where should the listener stand?   A whispering gallery is feet long and feet wide. Where should the speaker and the listener stand, and how far does the whisper travel on its way across?   Solution.      Blank box in three rows, for the semi-axes and the focal distance, for where the two people stand, and for the distance the whisper travels.      "
},
{
  "id": "fig-skel-stpauls-1809",
  "level": "2",
  "url": "subsec-skel-app-whisper.html#fig-skel-stpauls-1809",
  "type": "Figure",
  "number": "3.7.24",
  "title": "",
  "body": " The interior of St. Paul's Cathedral beneath Wren's dome. Hand-coloured aquatint by Thomas Rowlandson and Augustus Pugin, from Ackermann's Microcosm of London (1809). Public domain, via The Metropolitan Museum of Art .    A hand-coloured aquatint from 1809 showing the interior of Saint Paul's Cathedral, looking up toward the great dome above the crossing, with small figures of visitors walking the marble floor below.    "
},
{
  "id": "fig-skel-ellipse-whisper",
  "level": "2",
  "url": "subsec-skel-app-whisper.html#fig-skel-ellipse-whisper",
  "type": "Figure",
  "number": "3.7.25",
  "title": "",
  "body": " A whispering gallery seen from above. Five sound paths leave the speaker at one focus, bounce off the elliptical wall, and all arrive at the listener at the other focus. Each path has the same total length .     aa = 3.2  bb = 2.2  cc = sqrt(aa^2 - bb^2)  E(x,y) = x^2\/aa^2 + y^2\/bb^2  Px(t) = aa*cos(t)  Py(t) = bb*sin(t)                 F_2  \\text{speaker}   F_1  \\text{listener}              "
},
{
  "id": "vid-skel-whispering-gallery",
  "level": "2",
  "url": "subsec-skel-app-whisper.html#vid-skel-whispering-gallery",
  "type": "Figure",
  "number": "3.7.26",
  "title": "",
  "body": " Animation: sound leaves one focus in many directions, reflects off the wall, and reconverges at the other focus every path the same length .   "
},
{
  "id": "ex-skel-app-whisper",
  "level": "2",
  "url": "subsec-skel-app-whisper.html#ex-skel-app-whisper",
  "type": "Example",
  "number": "3.7.27",
  "title": "Where should the listener stand?",
  "body": " Where should the listener stand?   A whispering gallery is feet long and feet wide. Where should the speaker and the listener stand, and how far does the whisper travel on its way across?   Solution.      Blank box in three rows, for the semi-axes and the focal distance, for where the two people stand, and for the distance the whisper travels.     "
},
{
  "id": "subsec-skel-app-loran",
  "level": "1",
  "url": "subsec-skel-app-loran.html",
  "type": "Subsection",
  "number": "3.7.6",
  "title": "*Application: Hyperbolic Navigation (LORAN)",
  "body": " *Application: Hyperbolic Navigation (LORAN)   Starred section. This one is for the interested reader. It will not be examined.  Progress in electrical engineering enabled navigation systems based on the transmission of electromagnetic waves. One example is LORAN-C marine navigation, developed in the United States during World War II. A vessel receives a synchronized signal from a pair of transmitters; the signal from the more distant transmitter arrives later, so the measured delay determines the difference between the vessel's distances to the two transmitters, where is the signal speed.  Say what that single measurement tells the vessel, and what a second one adds.     Blank box in three rows, for the curve a single delay determines, for what the sign of the delay adds, and for what a second measurement contributes.     Hyperbolic navigation. The measured delay places the unknown position on the solid hyperbola with foci at the receivers and ; a different delay would place it on the dashed one instead.     cc = 3  aa = 1.5  bb = sqrt(cc^2 - aa^2)  H(x,y) = x^2\/aa^2 - y^2\/bb^2  aa2 = 0.7  bb2 = sqrt(cc^2 - aa2^2)  H2(x,y) = x^2\/aa2^2 - y^2\/bb2^2  sP = 0.9          A   P_2   P_1  |r_2-r_1|=2a  r_2  r_1                  Animation: the point moves, and both signal distances and change but their difference does not, tracing out the hyperbola.     Locating a hiker from three receivers   Three receivers , , and are deployed in the landscape. The figure captures the distances we know. Emma's tourist navigation device sends a signal to all three receivers. The signal arrives at receivers and at the same time, and at receiver it arrives microseconds later. Where is Emma located? Assume the signal travels km per second, and determine the position in a suitably chosen coordinate system.   The exercise data: and are km apart, and is km directly above the point km beyond .                 48\\ \\text{km}      12\\ \\text{km}       36\\ \\text{km}   P_2   P_1   P_3                Solution.      Blank box in six rows, for translating the timing facts into geometry, for the choice of coordinates and the positions of the three receivers, for the perpendicular bisector, for the hyperbola, for solving the two together, and for the answer with its check.       What if Emma were not equidistant from and ?  The exercise was arranged so that the signal reached and simultaneously, and that is what kept the algebra easy: a distance difference of zero is the degenerate case of the hyperbola, and the locus collapses to a straight line, the perpendicular bisector of . We then only had to substitute a linear parametrization into one quadratic equation.  If the two arrival times differed, the delay would instead give a nonzero difference , and Emma would lie on a genuine second hyperbola, with foci and tilted, since its focal axis is not parallel to a coordinate axis. Locating her would then mean intersecting the correct branches of two hyperbolas, as in the figure below. Conceptually nothing changes each measurement contributes one curve, and the position is their common point but algebraically we would be solving two quadratic equations together rather than a linear one and a quadratic one.    Two measurements fix the position. The first delay (receivers , ) puts on the blue branch; the second (receivers , ) puts it on the purple branch. The position is at the crossing, and the dashed segments show the three distances , , .     sP = 0.9  Px = 1.5*cosh(sP)  Py = sqrt(6.75)*sinh(sP)  k1 = sqrt((Px+3)^2 + Py^2) - sqrt((Px-3)^2 + Py^2)  k2 = sqrt((Px+1)^2 + (Py-3.8)^2) - sqrt((Px-3)^2 + Py^2)  H1(x,y) = sqrt((x+3)^2 + y^2) - sqrt((x-3)^2 + y^2)  H2(x,y) = sqrt((x+1)^2 + (y-3.8)^2) - sqrt((x-3)^2 + y^2)         r_1  r_2  r_3          r_2-r_1=2a  r_3-r_1=2a'    A   P_1   P_2   P_3                   "
},
{
  "id": "fig-skel-hyperbola-loran",
  "level": "2",
  "url": "subsec-skel-app-loran.html#fig-skel-hyperbola-loran",
  "type": "Figure",
  "number": "3.7.28",
  "title": "",
  "body": " Hyperbolic navigation. The measured delay places the unknown position on the solid hyperbola with foci at the receivers and ; a different delay would place it on the dashed one instead.     cc = 3  aa = 1.5  bb = sqrt(cc^2 - aa^2)  H(x,y) = x^2\/aa^2 - y^2\/bb^2  aa2 = 0.7  bb2 = sqrt(cc^2 - aa2^2)  H2(x,y) = x^2\/aa2^2 - y^2\/bb2^2  sP = 0.9          A   P_2   P_1  |r_2-r_1|=2a  r_2  r_1                "
},
{
  "id": "vid-skel-hyperbolic-navigation",
  "level": "2",
  "url": "subsec-skel-app-loran.html#vid-skel-hyperbolic-navigation",
  "type": "Figure",
  "number": "3.7.29",
  "title": "",
  "body": " Animation: the point moves, and both signal distances and change but their difference does not, tracing out the hyperbola.   "
},
{
  "id": "ex-skel-app-loran",
  "level": "2",
  "url": "subsec-skel-app-loran.html#ex-skel-app-loran",
  "type": "Example",
  "number": "3.7.30",
  "title": "Locating a hiker from three receivers.",
  "body": " Locating a hiker from three receivers   Three receivers , , and are deployed in the landscape. The figure captures the distances we know. Emma's tourist navigation device sends a signal to all three receivers. The signal arrives at receivers and at the same time, and at receiver it arrives microseconds later. Where is Emma located? Assume the signal travels km per second, and determine the position in a suitably chosen coordinate system.   The exercise data: and are km apart, and is km directly above the point km beyond .                 48\\ \\text{km}      12\\ \\text{km}       36\\ \\text{km}   P_2   P_1   P_3                Solution.      Blank box in six rows, for translating the timing facts into geometry, for the choice of coordinates and the positions of the three receivers, for the perpendicular bisector, for the hyperbola, for solving the two together, and for the answer with its check.     "
},
{
  "id": "rem-skel-loran-two-hyperbolas",
  "level": "2",
  "url": "subsec-skel-app-loran.html#rem-skel-loran-two-hyperbolas",
  "type": "Remark",
  "number": "3.7.32",
  "title": "What if Emma were not equidistant from <span class=\"process-math\">\\(P_1\\)<\/span> and <span class=\"process-math\">\\(P_3\\text{?}\\)<\/span>",
  "body": " What if Emma were not equidistant from and ?  The exercise was arranged so that the signal reached and simultaneously, and that is what kept the algebra easy: a distance difference of zero is the degenerate case of the hyperbola, and the locus collapses to a straight line, the perpendicular bisector of . We then only had to substitute a linear parametrization into one quadratic equation.  If the two arrival times differed, the delay would instead give a nonzero difference , and Emma would lie on a genuine second hyperbola, with foci and tilted, since its focal axis is not parallel to a coordinate axis. Locating her would then mean intersecting the correct branches of two hyperbolas, as in the figure below. Conceptually nothing changes each measurement contributes one curve, and the position is their common point but algebraically we would be solving two quadratic equations together rather than a linear one and a quadratic one.  "
},
{
  "id": "fig-skel-hyperbola-loran-fix",
  "level": "2",
  "url": "subsec-skel-app-loran.html#fig-skel-hyperbola-loran-fix",
  "type": "Figure",
  "number": "3.7.33",
  "title": "",
  "body": " Two measurements fix the position. The first delay (receivers , ) puts on the blue branch; the second (receivers , ) puts it on the purple branch. The position is at the crossing, and the dashed segments show the three distances , , .     sP = 0.9  Px = 1.5*cosh(sP)  Py = sqrt(6.75)*sinh(sP)  k1 = sqrt((Px+3)^2 + Py^2) - sqrt((Px-3)^2 + Py^2)  k2 = sqrt((Px+1)^2 + (Py-3.8)^2) - sqrt((Px-3)^2 + Py^2)  H1(x,y) = sqrt((x+3)^2 + y^2) - sqrt((x-3)^2 + y^2)  H2(x,y) = sqrt((x+1)^2 + (y-3.8)^2) - sqrt((x-3)^2 + y^2)         r_1  r_2  r_3          r_2-r_1=2a  r_3-r_1=2a'    A   P_1   P_2   P_3                  "
},
{
  "id": "subsec-skel-elliptical-paraboloid",
  "level": "1",
  "url": "subsec-skel-elliptical-paraboloid.html",
  "type": "Subsection",
  "number": "3.8.1",
  "title": "Elliptical Paraboloid",
  "body": " Elliptical Paraboloid  We begin with the case in which and appear squared with coefficients of the same sign, while appears only to the first power. In equation , take , , , , and . Equation then reduces to the surface known as an elliptical paraboloid .  Find its traces in the planes , , and .     Blank box in four rows, one for each of the three traces and one for the name of the surface.     Grids for the traces of the elliptical paraboloid in the planes , , and .     Empty coordinate grid labelled x=2, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled y=-3, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled z=1, for sketching the trace of the surface in that plane.       Slicing the elliptical paraboloid with planes , , and .      Slicing with planes , , and . Use it to check the traces you found.    "
},
{
  "id": "subsec-skel-elliptical-paraboloid-2",
  "level": "2",
  "url": "subsec-skel-elliptical-paraboloid.html#subsec-skel-elliptical-paraboloid-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "elliptical paraboloid "
},
{
  "id": "fig-skel-elliptical-paraboloid-traces",
  "level": "2",
  "url": "subsec-skel-elliptical-paraboloid.html#fig-skel-elliptical-paraboloid-traces",
  "type": "Figure",
  "number": "3.8.1",
  "title": "",
  "body": " Grids for the traces of the elliptical paraboloid in the planes , , and .     Empty coordinate grid labelled x=2, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled y=-3, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled z=1, for sketching the trace of the surface in that plane.    "
},
{
  "id": "fig-skel-elliptical-paraboloid-slices",
  "level": "2",
  "url": "subsec-skel-elliptical-paraboloid.html#fig-skel-elliptical-paraboloid-slices",
  "type": "Figure",
  "number": "3.8.2",
  "title": "",
  "body": " Slicing the elliptical paraboloid with planes , , and .   "
},
{
  "id": "fig-skel-elliptical-paraboloid-video",
  "level": "2",
  "url": "subsec-skel-elliptical-paraboloid.html#fig-skel-elliptical-paraboloid-video",
  "type": "Figure",
  "number": "3.8.3",
  "title": "",
  "body": " Slicing with planes , , and . Use it to check the traces you found.   "
},
{
  "id": "subsec-skel-hyperbolic-paraboloid",
  "level": "1",
  "url": "subsec-skel-hyperbolic-paraboloid.html",
  "type": "Subsection",
  "number": "3.8.2",
  "title": "Hyperbolic Paraboloid",
  "body": " Hyperbolic Paraboloid  Now change a single sign: keep to the first power, but let the squared terms in and carry opposite signs. In equation , take , , , , and . Equation becomes a hyperbolic paraboloid . That one sign is enough to change the surface completely.  Take the same three planes , , and as in , and find the traces.     Blank box in four rows, one for each of the three traces and one for the name of the surface.     Grids for the traces of the hyperbolic paraboloid in the planes , , and .     Empty coordinate grid labelled x=2, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled y=-3, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled z=1, for sketching the trace of the surface in that plane.       Slicing the hyperbolic paraboloid with planes , , and .      Slicing with planes , , and . Use it to check the traces you found.    "
},
{
  "id": "subsec-skel-hyperbolic-paraboloid-2",
  "level": "2",
  "url": "subsec-skel-hyperbolic-paraboloid.html#subsec-skel-hyperbolic-paraboloid-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "hyperbolic paraboloid "
},
{
  "id": "fig-skel-hyperbolic-paraboloid-traces",
  "level": "2",
  "url": "subsec-skel-hyperbolic-paraboloid.html#fig-skel-hyperbolic-paraboloid-traces",
  "type": "Figure",
  "number": "3.8.4",
  "title": "",
  "body": " Grids for the traces of the hyperbolic paraboloid in the planes , , and .     Empty coordinate grid labelled x=2, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled y=-3, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled z=1, for sketching the trace of the surface in that plane.    "
},
{
  "id": "fig-skel-hyperbolic-paraboloid-slices",
  "level": "2",
  "url": "subsec-skel-hyperbolic-paraboloid.html#fig-skel-hyperbolic-paraboloid-slices",
  "type": "Figure",
  "number": "3.8.5",
  "title": "",
  "body": " Slicing the hyperbolic paraboloid with planes , , and .   "
},
{
  "id": "fig-skel-hyperbolic-paraboloid-video",
  "level": "2",
  "url": "subsec-skel-hyperbolic-paraboloid.html#fig-skel-hyperbolic-paraboloid-video",
  "type": "Figure",
  "number": "3.8.6",
  "title": "",
  "body": " Slicing with planes , , and . Use it to check the traces you found.   "
},
{
  "id": "subsec-skel-ellipsoid",
  "level": "1",
  "url": "subsec-skel-ellipsoid.html",
  "type": "Subsection",
  "number": "3.8.3",
  "title": "Ellipsoid",
  "body": " Ellipsoid  Suppose next that all three variables appear squared with coefficients of the same sign, and that no linear term is present at all. In equation , take , , , , and . Equation reduces to an ellipsoid .  Find the traces in the three coordinate planes , , and .     Blank box in four rows, one for each of the three traces and one for the name of the surface.     Grids for the traces of the ellipsoid in the coordinate planes , , and .     Empty coordinate grid labelled x=0, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled y=0, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled z=0, for sketching the trace of the surface in that plane.       Slicing the ellipsoid with planes , , and .      Slicing the ellipsoid with planes , , and . Use it to check the traces you found.    "
},
{
  "id": "subsec-skel-ellipsoid-2",
  "level": "2",
  "url": "subsec-skel-ellipsoid.html#subsec-skel-ellipsoid-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "ellipsoid "
},
{
  "id": "fig-skel-ellipsoid-traces",
  "level": "2",
  "url": "subsec-skel-ellipsoid.html#fig-skel-ellipsoid-traces",
  "type": "Figure",
  "number": "3.8.7",
  "title": "",
  "body": " Grids for the traces of the ellipsoid in the coordinate planes , , and .     Empty coordinate grid labelled x=0, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled y=0, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled z=0, for sketching the trace of the surface in that plane.    "
},
{
  "id": "fig-skel-ellipsoid-slices",
  "level": "2",
  "url": "subsec-skel-ellipsoid.html#fig-skel-ellipsoid-slices",
  "type": "Figure",
  "number": "3.8.8",
  "title": "",
  "body": " Slicing the ellipsoid with planes , , and .   "
},
{
  "id": "fig-skel-ellipsoid-video",
  "level": "2",
  "url": "subsec-skel-ellipsoid.html#fig-skel-ellipsoid-video",
  "type": "Figure",
  "number": "3.8.9",
  "title": "",
  "body": " Slicing the ellipsoid with planes , , and . Use it to check the traces you found.   "
},
{
  "id": "subsec-skel-elliptic-cone",
  "level": "1",
  "url": "subsec-skel-elliptic-cone.html",
  "type": "Subsection",
  "number": "3.8.4",
  "title": "Elliptic Cone",
  "body": " Elliptic Cone  Finally, keep all three squared terms, but let the coefficient of be negative and set the constant on the right-hand side to zero. In equation , take , , , , and . Equation becomes an elliptic cone .  Find the traces in the planes , , and .     Blank box in four rows, one for each of the three traces and one for the name of the surface.     Grids for the traces of the elliptic cone in the planes , , and .     Empty coordinate grid labelled x=2, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled y=-3, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled z=1, for sketching the trace of the surface in that plane.       Slicing the elliptic cone with planes , , and .      Slicing the elliptic cone with planes , , and . Use it to check the traces you found.    "
},
{
  "id": "subsec-skel-elliptic-cone-2",
  "level": "2",
  "url": "subsec-skel-elliptic-cone.html#subsec-skel-elliptic-cone-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "elliptic cone "
},
{
  "id": "fig-skel-elliptic-cone-traces",
  "level": "2",
  "url": "subsec-skel-elliptic-cone.html#fig-skel-elliptic-cone-traces",
  "type": "Figure",
  "number": "3.8.10",
  "title": "",
  "body": " Grids for the traces of the elliptic cone in the planes , , and .     Empty coordinate grid labelled x=2, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled y=-3, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled z=1, for sketching the trace of the surface in that plane.    "
},
{
  "id": "fig-skel-elliptic-cone-slices",
  "level": "2",
  "url": "subsec-skel-elliptic-cone.html#fig-skel-elliptic-cone-slices",
  "type": "Figure",
  "number": "3.8.11",
  "title": "",
  "body": " Slicing the elliptic cone with planes , , and .   "
},
{
  "id": "fig-skel-elliptic-cone-video",
  "level": "2",
  "url": "subsec-skel-elliptic-cone.html#fig-skel-elliptic-cone-video",
  "type": "Figure",
  "number": "3.8.12",
  "title": "",
  "body": " Slicing the elliptic cone with planes , , and . Use it to check the traces you found.   "
},
{
  "id": "subsec-skel-hyperboloids",
  "level": "1",
  "url": "subsec-skel-hyperboloids.html",
  "type": "Subsection",
  "number": "3.8.5",
  "title": "Hyperboloids",
  "body": " Hyperboloids  The two remaining quadric surfaces are left for you to explore. The aim of this subsection is to practice the slicing method of the previous subsections on a new pair of surfaces and, in doing so, to see what separates a hyperboloid of one sheet from a hyperboloid of two sheets.   Slicing the Hyperboloids   Use the same slicing method as in the previous subsections to study the two surfaces both of which come from equation . For the first surface , , , , and ; for the second surface , , , , and . For the ellipsoid all three squared terms were positive; here exactly one squared term is negative for the first surface and exactly two are negative for the second. Keep this count in mind as you work through the traces. Discover why the first is called a hyperboloid of one sheet while the second is called a hyperboloid of two sheets . Pay particular attention to the traces in the horizontal planes : they are what tells the two surfaces apart.     For the surface , find the trace in the plane for an arbitrary constant , and the traces in the coordinate planes and . For which values of does the plane actually intersect the surface? Identify each trace as an ellipse, parabola, or hyperbola.     Blank box in three rows, for the horizontal trace, for the values of c that give a trace, and for the two traces in the coordinate planes.     Grids for the traces of the hyperboloid of one sheet in the coordinate planes , , and .     Empty coordinate grid labelled x=0, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled y=0, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled z=0, for sketching the trace of the surface in that plane.       Slicing the hyperboloid of one sheet with planes , , and .      Slicing the hyperboloid of one sheet with planes , , and . Use it to check the traces you found.        Repeat the analysis for the surface . For which values of does the plane intersect the surface this time? What happens for between those values?     Blank box in three rows, for the horizontal trace, for the three cases in c, and for the two traces in the coordinate planes.     Grids for the traces of the hyperboloid of two sheets in the coordinate planes , , and a plane that meets it.     Empty coordinate grid labelled x=0, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled y=0, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled z=c, for sketching the trace of the surface in that plane.       Slicing the hyperboloid of two sheets with planes , , and .      Slicing the hyperboloid of two sheets with planes , , and . Use it to check the traces you found.        Using only the traces in the planes , explain why the first surface is called a hyperboloid of one sheet and the second a hyperboloid of two sheets . Can you predict the number of sheets directly from the signs in the equation?     Blank box in three rows, for the explanation from the horizontal traces, for the sign rule, and for how to identify the axis.       "
},
{
  "id": "activity-skel-hyperboloids",
  "level": "2",
  "url": "subsec-skel-hyperboloids.html#activity-skel-hyperboloids",
  "type": "Activity",
  "number": "3.8.5.1",
  "title": "Slicing the Hyperboloids.",
  "body": " Slicing the Hyperboloids   Use the same slicing method as in the previous subsections to study the two surfaces both of which come from equation . For the first surface , , , , and ; for the second surface , , , , and . For the ellipsoid all three squared terms were positive; here exactly one squared term is negative for the first surface and exactly two are negative for the second. Keep this count in mind as you work through the traces. Discover why the first is called a hyperboloid of one sheet while the second is called a hyperboloid of two sheets . Pay particular attention to the traces in the horizontal planes : they are what tells the two surfaces apart.     For the surface , find the trace in the plane for an arbitrary constant , and the traces in the coordinate planes and . For which values of does the plane actually intersect the surface? Identify each trace as an ellipse, parabola, or hyperbola.     Blank box in three rows, for the horizontal trace, for the values of c that give a trace, and for the two traces in the coordinate planes.     Grids for the traces of the hyperboloid of one sheet in the coordinate planes , , and .     Empty coordinate grid labelled x=0, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled y=0, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled z=0, for sketching the trace of the surface in that plane.       Slicing the hyperboloid of one sheet with planes , , and .      Slicing the hyperboloid of one sheet with planes , , and . Use it to check the traces you found.        Repeat the analysis for the surface . For which values of does the plane intersect the surface this time? What happens for between those values?     Blank box in three rows, for the horizontal trace, for the three cases in c, and for the two traces in the coordinate planes.     Grids for the traces of the hyperboloid of two sheets in the coordinate planes , , and a plane that meets it.     Empty coordinate grid labelled x=0, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled y=0, for sketching the trace of the surface in that plane.     Empty coordinate grid labelled z=c, for sketching the trace of the surface in that plane.       Slicing the hyperboloid of two sheets with planes , , and .      Slicing the hyperboloid of two sheets with planes , , and . Use it to check the traces you found.        Using only the traces in the planes , explain why the first surface is called a hyperboloid of one sheet and the second a hyperboloid of two sheets . Can you predict the number of sheets directly from the signs in the equation?     Blank box in three rows, for the explanation from the horizontal traces, for the sign rule, and for how to identify the axis.      "
},
{
  "id": "subsec-skel-quadric-summary",
  "level": "1",
  "url": "subsec-skel-quadric-summary.html",
  "type": "Subsection",
  "number": "3.8.6",
  "title": "Summary of the Quadric Surfaces",
  "body": " Summary of the Quadric Surfaces  We collect the six surfaces of this section in . For each one the table gives its equation, a picture of the surface, and the equation and type of the cross-section cut by the planes , , and ; a cell also notes any value of for which that slice is just a point or a pair of lines. Every entry is one you worked out above, so use the table to check your completed notes, and keep it afterwards as a reference. A printable copy is available as a PDF .   The six parent quadric surfaces, with the equation and type of the slice cut by each family of coordinate planes , , and .   A table of the six quadric surfaces. Each row gives the equation, a three-dimensional picture of the surface, and, for the x-equals-c, y-equals-c, and z-equals-c planes, the equation of the cross-section, its type (parabola, ellipse, or hyperbola with its opening direction), and any value of c for which the slice is only a point or a pair of lines.      The quadric surfaces told by their slices, on the parent graphs , , , , and .     retells the table on the parent graphs, the ones whose coefficients are all or : slicing with , , and gives two parabolas and a circle for the paraboloid, two pairs of crossing lines and circles for the cone, and two hyperbolas and a circle for each hyperboloid. It then tells the two hyperboloids apart by rearranging their equations: has a circle at every height, so nothing restricts and the surface is one sheet, while needs , so the slab is empty and the surface splits in two. The hyperbolic paraboloid comes last, with its two parabolas of opposite types and its hyperbolas.  "
},
{
  "id": "fig-skel-quadric-summary",
  "level": "2",
  "url": "subsec-skel-quadric-summary.html#fig-skel-quadric-summary",
  "type": "Figure",
  "number": "3.8.19",
  "title": "",
  "body": " The six parent quadric surfaces, with the equation and type of the slice cut by each family of coordinate planes , , and .   A table of the six quadric surfaces. Each row gives the equation, a three-dimensional picture of the surface, and, for the x-equals-c, y-equals-c, and z-equals-c planes, the equation of the cross-section, its type (parabola, ellipse, or hyperbola with its opening direction), and any value of c for which the slice is only a point or a pair of lines.    "
},
{
  "id": "fig-skel-quadric-summary-video",
  "level": "2",
  "url": "subsec-skel-quadric-summary.html#fig-skel-quadric-summary-video",
  "type": "Figure",
  "number": "3.8.20",
  "title": "",
  "body": " The quadric surfaces told by their slices, on the parent graphs , , , , and .   "
},
{
  "id": "subsec-skel-quadric-applications",
  "level": "1",
  "url": "subsec-skel-quadric-applications.html",
  "type": "Subsection",
  "number": "3.8.7",
  "title": "Quadric Surfaces in the World",
  "body": " Quadric Surfaces in the World  The surfaces of this section are more than abstract shapes. Each one appears in the physical world, and often it appears because of the very geometric properties we have been discovering by slicing.   Elliptical paraboloid. A paraboloid has a striking reflective property: every ray travelling parallel to its axis bounces off the surface and passes through a single point, the focus. This is why the dishes of radio telescopes and satellite receivers, and the reflectors behind car headlights and solar concentrators, are shaped like paraboloids they gather parallel incoming rays to one point, or, run in reverse, send rays out in a single parallel beam. The benefit is sensitivity: because parallel rays converge on the focus no matter where they strike the surface, enlarging the dish simply gathers more of a faint signal onto the same receiver, letting a radio telescope detect fainter and more distant objects. The National Radio Astronomy Observatory explains how a parabolic dish bounces incoming radio waves to a focus .   The dishes of the Very Large Array are elliptical paraboloids, focusing incoming radio waves onto a single receiver. (Photo: Wikimedia Commons, CC BY 3.0.)   A row of large white parabolic radio-telescope dishes on a desert plain.     Hyperbolic paraboloid. The saddle is doubly ruled : through every point pass two straight lines that lie entirely on the surface, just like the flat traces the two crossing lines in the plane  that appear when we slice it in . A doubly curved roof can therefore be built out of straight beams, or poured over straight formwork, which makes the hyperbolic paraboloid both strong and inexpensive to build. It is the shape of many saddle roofs and of Félix Candela's thin concrete shells and, on a smaller scale, of a Pringles potato chip. The benefit is efficiency: a thin shell of this shape carries its load by compression and tension acting within the surface rather than by bending, so it can roof a very wide span with only a few inches of material. Encyclopaedia Britannica's article on shell structures describes how such curved roofs are engineered from straight lines.   The roof of the Scotiabank Saddledome in Calgary is a hyperbolic paraboloid. (Photo: Wikimedia Commons, CC BY-SA 3.0.)   A large arena whose roof dips in the middle and rises at the sides like a saddle.     Ellipsoid. An ellipsoid has two focal points, and a wave leaving one focus reflects off the surface straight toward the other. In a whispering gallery a whisper at one focus is heard clearly across the room at the other; in medical lithotripsy a shock wave generated at one focus is focused onto a kidney stone placed at the other, breaking it apart without surgery. On the largest scale, the Earth itself is modeled as a slightly flattened ellipsoid the reference ellipsoid against which GPS coordinates are measured. The benefit of this two-focus focusing is precision without contact: a lithotripter can concentrate its energy on a stone deep inside the body while sparing the surrounding tissue. Modeling the Earth as an ellipsoid brings a different benefit a single smooth equation captures its slight flattening, giving GPS a far more accurate reference than a sphere would. NOAA's National Geodetic Survey describes the reference ellipsoids that anchor those coordinates.   The Earth is modeled as an oblate ellipsoid, the reference surface behind GPS coordinates. (Image: NASA.)   A photograph of the whole Earth from space, very nearly spherical but slightly flattened.     Elliptic cone. When an aircraft flies faster than sound, the pressure waves it creates pile up into a cone that trails behind it, the Mach cone. The sonic boom you hear is the instant this cone of compressed air sweeps past you. This cone is not a design choice but an unavoidable consequence of the motion; even so, its geometry is informative: the sine of its half-angle equals , where is the Mach number, so a narrower cone means a faster aircraft. NASA's Glenn Research Center describes how supersonic disturbances stay confined within this cone .   A fighter jet at transonic speed, wrapped in a cone-shaped condensation cloud that traces out the Mach cone. (Photo: U.S. Navy.)   A jet in flight enveloped by a cone-shaped white cloud of condensed water vapor.     Hyperboloid of one sheet. Like the saddle, this surface is ruled  recall the two straight-line traces we found in the planes in . Because straight members can be arranged to sweep out its double curvature, it can be built cheaply from straight beams or straight formwork while remaining very stiff. This is exactly why the cooling towers of power plants, and open lattice towers such as Vladimir Shukhov's, are hyperboloids of one sheet. The benefit is that stiffness and wind resistance come almost for free: because the surface is ruled, the whole tower is assembled from straight, easily fabricated members, so it reaches great height with remarkably little material. The University of Houston's Engines of Our Ingenuity tells the story of Shukhov and these ruled towers.   A power-plant cooling tower is a hyperboloid of one sheet, assembled from straight structural members. (Photo: Wikimedia Commons, CC BY 3.0.)   A tall concrete cooling tower that narrows to a waist in the middle and flares out at the top and bottom.     Hyperboloid of two sheets. Like the ellipse, a hyperbola has two foci, and a ray aimed at one focus reflects toward the other. Reflecting telescopes of the Cassegrain and Ritchey Chrétien type including the Hubble Space Telescope use mirrors ground to hyperboloidal shapes to fold a long optical path into a short tube. The same two-focus idea drives hyperbolic navigation : comparing the arrival times of two signals places a receiver on a hyperboloid, and intersecting several such surfaces is how systems from LORAN to GPS pin down a location. The benefit is sharpness in a compact instrument: the paired hyperboloidal mirrors fold a long focal length into a short tube and cancel the aberrations that would blur a simpler design, keeping Hubble's images crisp across its whole field of view. NASA explains how these curved mirrors gather starlight in its overview of the Hubble Space Telescope's optics .   The Hubble Space Telescope focuses light with hyperboloidal mirrors. (Image: NASA.)   The cylindrical Hubble Space Telescope in orbit above the Earth.    "
},
{
  "id": "subsec-skel-quadric-applications-3",
  "level": "2",
  "url": "subsec-skel-quadric-applications.html#subsec-skel-quadric-applications-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Elliptical paraboloid. "
},
{
  "id": "fig-skel-app-paraboloid",
  "level": "2",
  "url": "subsec-skel-quadric-applications.html#fig-skel-app-paraboloid",
  "type": "Figure",
  "number": "3.8.21",
  "title": "",
  "body": " The dishes of the Very Large Array are elliptical paraboloids, focusing incoming radio waves onto a single receiver. (Photo: Wikimedia Commons, CC BY 3.0.)   A row of large white parabolic radio-telescope dishes on a desert plain.   "
},
{
  "id": "subsec-skel-quadric-applications-5",
  "level": "2",
  "url": "subsec-skel-quadric-applications.html#subsec-skel-quadric-applications-5",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Hyperbolic paraboloid. doubly ruled "
},
{
  "id": "fig-skel-app-hyperbolic-paraboloid",
  "level": "2",
  "url": "subsec-skel-quadric-applications.html#fig-skel-app-hyperbolic-paraboloid",
  "type": "Figure",
  "number": "3.8.22",
  "title": "",
  "body": " The roof of the Scotiabank Saddledome in Calgary is a hyperbolic paraboloid. (Photo: Wikimedia Commons, CC BY-SA 3.0.)   A large arena whose roof dips in the middle and rises at the sides like a saddle.   "
},
{
  "id": "subsec-skel-quadric-applications-7",
  "level": "2",
  "url": "subsec-skel-quadric-applications.html#subsec-skel-quadric-applications-7",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Ellipsoid. lithotripsy "
},
{
  "id": "fig-skel-app-ellipsoid",
  "level": "2",
  "url": "subsec-skel-quadric-applications.html#fig-skel-app-ellipsoid",
  "type": "Figure",
  "number": "3.8.23",
  "title": "",
  "body": " The Earth is modeled as an oblate ellipsoid, the reference surface behind GPS coordinates. (Image: NASA.)   A photograph of the whole Earth from space, very nearly spherical but slightly flattened.   "
},
{
  "id": "subsec-skel-quadric-applications-9",
  "level": "2",
  "url": "subsec-skel-quadric-applications.html#subsec-skel-quadric-applications-9",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Elliptic cone. sonic boom "
},
{
  "id": "fig-skel-app-cone",
  "level": "2",
  "url": "subsec-skel-quadric-applications.html#fig-skel-app-cone",
  "type": "Figure",
  "number": "3.8.24",
  "title": "",
  "body": " A fighter jet at transonic speed, wrapped in a cone-shaped condensation cloud that traces out the Mach cone. (Photo: U.S. Navy.)   A jet in flight enveloped by a cone-shaped white cloud of condensed water vapor.   "
},
{
  "id": "subsec-skel-quadric-applications-11",
  "level": "2",
  "url": "subsec-skel-quadric-applications.html#subsec-skel-quadric-applications-11",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Hyperboloid of one sheet. ruled "
},
{
  "id": "fig-skel-app-hyperboloid-one-sheet",
  "level": "2",
  "url": "subsec-skel-quadric-applications.html#fig-skel-app-hyperboloid-one-sheet",
  "type": "Figure",
  "number": "3.8.25",
  "title": "",
  "body": " A power-plant cooling tower is a hyperboloid of one sheet, assembled from straight structural members. (Photo: Wikimedia Commons, CC BY 3.0.)   A tall concrete cooling tower that narrows to a waist in the middle and flares out at the top and bottom.   "
},
{
  "id": "subsec-skel-quadric-applications-13",
  "level": "2",
  "url": "subsec-skel-quadric-applications.html#subsec-skel-quadric-applications-13",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Hyperboloid of two sheets. hyperbolic navigation "
},
{
  "id": "fig-skel-app-hyperboloid-two-sheets",
  "level": "2",
  "url": "subsec-skel-quadric-applications.html#fig-skel-app-hyperboloid-two-sheets",
  "type": "Figure",
  "number": "3.8.26",
  "title": "",
  "body": " The Hubble Space Telescope focuses light with hyperboloidal mirrors. (Image: NASA.)   The cylindrical Hubble Space Telescope in orbit above the Earth.   "
},
{
  "id": "subsec-skel-cylinders",
  "level": "1",
  "url": "subsec-skel-cylinders.html",
  "type": "Subsection",
  "number": "3.8.8",
  "title": "Cylinders",
  "body": " Cylinders  One family of surfaces is still missing from this section, and it is the one whose name you already know. In everyday language a cylinder is a tin can; in this section the word means something broader, and the tin can is only the most familiar member of the family.    A cylinder is the set of all lines that are parallel to a given line and pass through a given plane curve, which is known as the generating curve of the cylinder.    The lines are called the rulings of the cylinder, and together they sweep out the surface, as in . Nothing in the definition asks the generating curve to be a circle, or even to be closed: any plane curve will do, and the rulings may be parallel to any line.   A cylinder: the lines through a plane curve (the generating curve) that are parallel to a given line .   A wavy curve C drawn in the xz-plane, and through each of its points a line parallel to the y-axis; the lines together form a corrugated sheet. A dashed line L parallel to the rulings stands to one side.     In this section the given line will always be parallel to one of the coordinate axes and the generating curve will lie in the coordinate plane perpendicular to it. That special position makes a cylinder easy to recognize from its equation, and the definition itself is all we need to draw it, as the next example shows.   A parabolic cylinder   Identify and sketch the surface .   Solution. (Which variable is missing from the equation? Sketch the generating curve in the coordinate plane of the other two variables and mark a point on it. Explain why the whole line through parallel to the axis of the missing variable lies on the surface, then use to name the surface.)     Blank box in four rows: the missing variable, the generating curve and its plane, a point P with the reason the line through P parallel to the axis of the missing variable lies on the surface, and the name of the surface.     Grids for the surface : the generating curve in the -plane, and the surface built from the line through and the other parallel lines.     Empty coordinate grid for the y=0, for sketching the generating curve.     Empty three-dimensional axes in a box, for sketching the generating curve, the line through P parallel to the axis of the missing variable, and the other parallel lines.       Building the surface from its definition: the generating curve, the line through a point of it parallel to the -axis, and all the other parallel lines.      Building from its generating curve: the line through parallel to the -axis, and then all the other parallel lines. Use it to check your sketch.      A word of warning. The equation is the equation of a parabola when we work in the -plane and the equation of a parabolic cylinder when we work in space. The equation alone cannot tell you which is meant; the context must. In this section, and in every chapter that follows, an equation in , , and describes a surface, even when one of the three letters happens not to appear.   A circular cylinder along the -axis   Identify and sketch the surface .   Solution. (Which variable is missing this time? Sketch the generating curve in the coordinate plane of the other two variables and mark a point on it. Explain why the whole line through parallel to the axis of the missing variable lies on the surface, then name the surface and say which axis is its axis.)     Blank box in four rows: the missing variable, the generating curve and its plane, a point P with the reason the line through P parallel to the axis of the missing variable lies on the surface, and the name of the surface with its axis.     Grids for the surface : the generating curve in the -plane, and the surface built from the line through and the other parallel lines.     Empty coordinate grid for the x=0, for sketching the generating curve.     Empty three-dimensional axes in a box, for sketching the generating curve, the line through P parallel to the axis of the missing variable, and the other parallel lines.       Building the surface from its definition: the generating curve, the line through a point of it parallel to the -axis, and all the other parallel lines.      Building from its generating curve: the line through parallel to the -axis, and then all the other parallel lines. Use it to check your sketch.      The two examples share one pattern, and it is the whole test for a cylinder in standard position. (State the test, say in which coordinate plane the generating curve then lies and which axis the rulings are parallel to, and decide whether every cylinder is a quadric surface: give an example of one that is not.)     Blank box in four rows: the test for a cylinder, where its generating curve lives, the direction of its rulings, and an example of a cylinder that is not a quadric surface.    "
},
{
  "id": "def-skel-cylinder",
  "level": "2",
  "url": "subsec-skel-cylinders.html#def-skel-cylinder",
  "type": "Definition",
  "number": "3.8.27",
  "title": "",
  "body": "  A cylinder is the set of all lines that are parallel to a given line and pass through a given plane curve, which is known as the generating curve of the cylinder.   "
},
{
  "id": "subsec-skel-cylinders-4",
  "level": "2",
  "url": "subsec-skel-cylinders.html#subsec-skel-cylinders-4",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "rulings "
},
{
  "id": "fig-skel-cylinder-definition",
  "level": "2",
  "url": "subsec-skel-cylinders.html#fig-skel-cylinder-definition",
  "type": "Figure",
  "number": "3.8.28",
  "title": "",
  "body": " A cylinder: the lines through a plane curve (the generating curve) that are parallel to a given line .   A wavy curve C drawn in the xz-plane, and through each of its points a line parallel to the y-axis; the lines together form a corrugated sheet. A dashed line L parallel to the rulings stands to one side.    "
},
{
  "id": "ex-skel-parabolic-cylinder",
  "level": "2",
  "url": "subsec-skel-cylinders.html#ex-skel-parabolic-cylinder",
  "type": "Example",
  "number": "3.8.29",
  "title": "A parabolic cylinder.",
  "body": " A parabolic cylinder   Identify and sketch the surface .   Solution. (Which variable is missing from the equation? Sketch the generating curve in the coordinate plane of the other two variables and mark a point on it. Explain why the whole line through parallel to the axis of the missing variable lies on the surface, then use to name the surface.)     Blank box in four rows: the missing variable, the generating curve and its plane, a point P with the reason the line through P parallel to the axis of the missing variable lies on the surface, and the name of the surface.     Grids for the surface : the generating curve in the -plane, and the surface built from the line through and the other parallel lines.     Empty coordinate grid for the y=0, for sketching the generating curve.     Empty three-dimensional axes in a box, for sketching the generating curve, the line through P parallel to the axis of the missing variable, and the other parallel lines.       Building the surface from its definition: the generating curve, the line through a point of it parallel to the -axis, and all the other parallel lines.      Building from its generating curve: the line through parallel to the -axis, and then all the other parallel lines. Use it to check your sketch.     "
},
{
  "id": "ex-skel-circular-cylinder",
  "level": "2",
  "url": "subsec-skel-cylinders.html#ex-skel-circular-cylinder",
  "type": "Example",
  "number": "3.8.33",
  "title": "A circular cylinder along the <span class=\"process-math\">\\(x\\)<\/span>-axis.",
  "body": " A circular cylinder along the -axis   Identify and sketch the surface .   Solution. (Which variable is missing this time? Sketch the generating curve in the coordinate plane of the other two variables and mark a point on it. Explain why the whole line through parallel to the axis of the missing variable lies on the surface, then name the surface and say which axis is its axis.)     Blank box in four rows: the missing variable, the generating curve and its plane, a point P with the reason the line through P parallel to the axis of the missing variable lies on the surface, and the name of the surface with its axis.     Grids for the surface : the generating curve in the -plane, and the surface built from the line through and the other parallel lines.     Empty coordinate grid for the x=0, for sketching the generating curve.     Empty three-dimensional axes in a box, for sketching the generating curve, the line through P parallel to the axis of the missing variable, and the other parallel lines.       Building the surface from its definition: the generating curve, the line through a point of it parallel to the -axis, and all the other parallel lines.      Building from its generating curve: the line through parallel to the -axis, and then all the other parallel lines. Use it to check your sketch.     "
},
{
  "id": "subsec-skel-fsv-functions-two-variables",
  "level": "1",
  "url": "subsec-skel-fsv-functions-two-variables.html",
  "type": "Subsection",
  "number": "4.1.1",
  "title": "Functions of Two Variables",
  "body": " Functions of Two Variables   One input and two inputs, side by side. On the left, determines the height . On the right, the pair determines the height , so is now a second input. Blue marks the input , green marks the second input , and gold marks the single output height in both graphs.    As an example consider . This function takes a pair of real numbers as its input and as an output gives a real number . Evaluate it at the point , and describe its domain. (Substituting is one line. For the domain, ask which pairs the formula accepts, and then which of those keep from going negative the disk drawn in is the second of these.)     Blank box in two rows, one for the value of the function at the given point and one for its domain.     The function takes a point of the disk and returns the single number . The point is sent to .     bt(t) = ((1-t)^2*1.6 + 2*t*(1-t)*7.0 + t^2*9.2, (1-t)^2*1.6 + 2*t*(1-t)*4.6 + t^2*0)  bb(t) = ((1-t)^2*(-1.44) + 2*t*(1-t)*3.8 + t^2*7.6, (1-t)^2*(-2.24) + 2*t*(1-t)*(-4.6) + t^2*0)              x^2+y^2\\le 1   x  y  z   P_0(0.5,0.5)    P(x,y)    f(0.5,0.5)=0.5    z=f(x,y)    f    f                 If we repeat this process for all the points inside the disk, we have a set of points in 3D of the form , which represent a surface known as a paraboloid . The surface is the graph of the function, and it is drawn in . Notice that the point of the domain sits in the -plane, while the corresponding point of the graph lies directly above it.   The graph of over the disk . The point of the domain lies in the -plane and the corresponding point lies on the surface directly above it.    A dome shaped surface, the graph of z equals one minus x squared minus y squared, sitting above a shaded disk in the x y plane. A dashed vertical segment joins the point P nought in the disk to the point P on the surface directly above it.      Read the coordinates of that point of the graph off , and say in one line how the graph of a function of two variables differs from the graph of a function of one variable. (The third coordinate is the number you computed above. For the comparison, count dimensions: what does the input live in, and what does the graph live in?)     Blank box in two rows, one for the coordinates of the point on the surface and one for the comparison between graphs of one and of two variables.    "
},
{
  "id": "fig-skel-fsv-one-vs-two-variables-video",
  "level": "2",
  "url": "subsec-skel-fsv-functions-two-variables.html#fig-skel-fsv-one-vs-two-variables-video",
  "type": "Figure",
  "number": "4.1.1",
  "title": "",
  "body": " One input and two inputs, side by side. On the left, determines the height . On the right, the pair determines the height , so is now a second input. Blue marks the input , green marks the second input , and gold marks the single output height in both graphs.   "
},
{
  "id": "fig-skel-fsv-mapping",
  "level": "2",
  "url": "subsec-skel-fsv-functions-two-variables.html#fig-skel-fsv-mapping",
  "type": "Figure",
  "number": "4.1.2",
  "title": "",
  "body": " The function takes a point of the disk and returns the single number . The point is sent to .     bt(t) = ((1-t)^2*1.6 + 2*t*(1-t)*7.0 + t^2*9.2, (1-t)^2*1.6 + 2*t*(1-t)*4.6 + t^2*0)  bb(t) = ((1-t)^2*(-1.44) + 2*t*(1-t)*3.8 + t^2*7.6, (1-t)^2*(-2.24) + 2*t*(1-t)*(-4.6) + t^2*0)              x^2+y^2\\le 1   x  y  z   P_0(0.5,0.5)    P(x,y)    f(0.5,0.5)=0.5    z=f(x,y)    f    f                "
},
{
  "id": "subsec-skel-fsv-functions-two-variables-6",
  "level": "2",
  "url": "subsec-skel-fsv-functions-two-variables.html#subsec-skel-fsv-functions-two-variables-6",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "paraboloid graph "
},
{
  "id": "fig-skel-fsv-paraboloid",
  "level": "2",
  "url": "subsec-skel-fsv-functions-two-variables.html#fig-skel-fsv-paraboloid",
  "type": "Figure",
  "number": "4.1.3",
  "title": "",
  "body": " The graph of over the disk . The point of the domain lies in the -plane and the corresponding point lies on the surface directly above it.    A dome shaped surface, the graph of z equals one minus x squared minus y squared, sitting above a shaded disk in the x y plane. A dashed vertical segment joins the point P nought in the disk to the point P on the surface directly above it.     "
},
{
  "id": "subsec-skel-fsv-level-curves",
  "level": "1",
  "url": "subsec-skel-fsv-level-curves.html",
  "type": "Subsection",
  "number": "4.1.2",
  "title": "Level Curves and Contour Maps",
  "body": " Level Curves and Contour Maps  Functions of two variables can be visualized by means of level curves . These are curves that connect points where the function takes on a given value . Take again and find its level curves. (Set and rearrange until only is on the left; the shape should then be recognizable at a glance. Say what curve you get and what its radius is, and note for which values of there is no curve at all.)     Blank box in three rows, for the equation of the level curve, for the shape and radius, and for the values of c that give no curve.     Level Curves of      Fill in the radius for each of the equally spaced values below, then look at , where these curves are drawn on the surface itself as intersections with the horizontal planes . (Notice which way round it goes: larger gives the smaller circle. Say why, from the shape of the surface.)     Blank box with five slots for the radii at the given values of c and a row for why a larger value of c gives a smaller circle.     Level curves of drawn on the surface at the equally spaced heights . The curve at height is the intersection of the graph with the horizontal plane ; higher values of give smaller circles.    A dome shaped surface with several horizontal circles drawn on it at different heights, each in a different colour. The circles are small near the top of the dome and grow larger further down.      Projecting those level curves down into the -plane gives the contour map (or contour plot ) of the function. Draw it on the grid below, labelling each circle with its value of . (Use the same five values, so the contour interval is constant at  that is what makes the spacing of the circles meaningful. After drawing it, say what close-together contours mean and what far-apart ones mean.)     Empty coordinate grid running from negative two to two in both directions, for drawing the contour map of the function.     Blank box in two rows, for what closely spaced contours indicate and what widely spaced contours indicate.     Sketching Level Curves   Sketch some level curves of the function .   Solution. (Set . For the result is a conic you met in ; name it, and give its two semi-axes in terms of . Then sketch the curves for several values of on the grid, and say which direction they are stretched in and by how much. What happens when , and when ?)     Blank box in three rows, for the equation of the level curve, for its shape and semi-axes, and for the two degenerate cases.     Empty coordinate grid taller than it is wide, running from negative one and a half to one and a half horizontally and negative two and a half to two and a half vertically, for sketching the elliptical level curves.    The surface itself is shown in ; it is the elliptic paraboloid of . Use it to check the curves you drew.   The elliptic paraboloid . Slicing it with a horizontal plane produces the ellipses you drew above; the rings drawn here are at the equally spaced heights .    A bowl shaped surface opening upwards, wider in the y direction than in the x direction, with several horizontal elliptical rings drawn on it at different heights.         Level Curves of a Saddle   Sketch some level curves of the function .   Solution. (Set . This time the shape depends on the sign of : for it is a conic you met in , so name it and give its vertices, separately for and , and say what gives. Then sketch the curves for on the grid, and say how the curve for is related to all the others.)     Blank box in five rows, for the equation of the level curve, for its shape and vertices when c is positive, for the case c equals zero, for its shape and vertices when c is negative, and for how the curve at c equals zero is related to the others.     Empty coordinate grid running from negative two and a half to two and a half in both directions, for sketching the level curves of the function.    The surface itself is shown in ; it is the hyperbolic paraboloid of . Use it to check the curves you drew.   The hyperbolic paraboloid over a disk centered at the origin, with heights drawn at half scale. Slicing it with a horizontal plane produces the curves you drew above; the curves drawn here are at the equally spaced heights .   A saddle shaped surface with coloured level curves drawn on it.   A saddle shaped surface over a disk, rising to two high lips over the positive and negative x axis and dipping to two low lips over the positive and negative y axis. Two black lines cross at the centre, where the surface is level. Orange and red curves run across the two high lips, and light and dark blue curves across the two low lips.        "
},
{
  "id": "subsec-skel-fsv-level-curves-2",
  "level": "2",
  "url": "subsec-skel-fsv-level-curves.html#subsec-skel-fsv-level-curves-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "level curves "
},
{
  "id": "fig-skel-fsv-level-curves-3d",
  "level": "2",
  "url": "subsec-skel-fsv-level-curves.html#fig-skel-fsv-level-curves-3d",
  "type": "Figure",
  "number": "4.1.4",
  "title": "",
  "body": " Level curves of drawn on the surface at the equally spaced heights . The curve at height is the intersection of the graph with the horizontal plane ; higher values of give smaller circles.    A dome shaped surface with several horizontal circles drawn on it at different heights, each in a different colour. The circles are small near the top of the dome and grow larger further down.     "
},
{
  "id": "subsec-skel-fsv-level-curves-8",
  "level": "2",
  "url": "subsec-skel-fsv-level-curves.html#subsec-skel-fsv-level-curves-8",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "contour map contour plot "
},
{
  "id": "ex-skel-fsv-level-curves",
  "level": "2",
  "url": "subsec-skel-fsv-level-curves.html#ex-skel-fsv-level-curves",
  "type": "Example",
  "number": "4.1.5",
  "title": "Sketching Level Curves.",
  "body": " Sketching Level Curves   Sketch some level curves of the function .   Solution. (Set . For the result is a conic you met in ; name it, and give its two semi-axes in terms of . Then sketch the curves for several values of on the grid, and say which direction they are stretched in and by how much. What happens when , and when ?)     Blank box in three rows, for the equation of the level curve, for its shape and semi-axes, and for the two degenerate cases.     Empty coordinate grid taller than it is wide, running from negative one and a half to one and a half horizontally and negative two and a half to two and a half vertically, for sketching the elliptical level curves.    The surface itself is shown in ; it is the elliptic paraboloid of . Use it to check the curves you drew.   The elliptic paraboloid . Slicing it with a horizontal plane produces the ellipses you drew above; the rings drawn here are at the equally spaced heights .    A bowl shaped surface opening upwards, wider in the y direction than in the x direction, with several horizontal elliptical rings drawn on it at different heights.       "
},
{
  "id": "ex-skel-fsv-saddle-level-curves",
  "level": "2",
  "url": "subsec-skel-fsv-level-curves.html#ex-skel-fsv-saddle-level-curves",
  "type": "Example",
  "number": "4.1.7",
  "title": "Level Curves of a Saddle.",
  "body": " Level Curves of a Saddle   Sketch some level curves of the function .   Solution. (Set . This time the shape depends on the sign of : for it is a conic you met in , so name it and give its vertices, separately for and , and say what gives. Then sketch the curves for on the grid, and say how the curve for is related to all the others.)     Blank box in five rows, for the equation of the level curve, for its shape and vertices when c is positive, for the case c equals zero, for its shape and vertices when c is negative, and for how the curve at c equals zero is related to the others.     Empty coordinate grid running from negative two and a half to two and a half in both directions, for sketching the level curves of the function.    The surface itself is shown in ; it is the hyperbolic paraboloid of . Use it to check the curves you drew.   The hyperbolic paraboloid over a disk centered at the origin, with heights drawn at half scale. Slicing it with a horizontal plane produces the curves you drew above; the curves drawn here are at the equally spaced heights .   A saddle shaped surface with coloured level curves drawn on it.   A saddle shaped surface over a disk, rising to two high lips over the positive and negative x axis and dipping to two low lips over the positive and negative y axis. Two black lines cross at the centre, where the surface is level. Orange and red curves run across the two high lips, and light and dark blue curves across the two low lips.       "
},
{
  "id": "subsec-skel-fsv-level-surfaces",
  "level": "1",
  "url": "subsec-skel-fsv-level-surfaces.html",
  "type": "Subsection",
  "number": "4.1.3",
  "title": "More Than Two Variables: Level Surfaces",
  "body": " More Than Two Variables: Level Surfaces  It is not possible to draw the graph of a function of more than two variables. The graph of a function would consist of the set of points in four-dimensional space . However, it is possible to draw the level surfaces of a function of three variables . These are the surfaces with equation   Identify the level surfaces of , then check your answer against . (Write out for this and compare it with . Give the radius in terms of , and say what happens for and for .)     Blank box in two rows, one for the family of level surfaces and their radius and one for the two degenerate cases.     The level surfaces of are spheres. Shown here are , , and , cut away so the inner ones are visible.    Three concentric spheres of radii one, two and three, drawn cut away so that the smaller spheres inside can be seen. Each sphere is a level surface on which the function x squared plus y squared plus z squared is constant.      For functions of four or more variables we can no longer visualize the graph or the level surfaces, and we must rely on intuition developed through the study of functions of two and three variables.   Level Surfaces of a Function of Three Variables   Describe the level surfaces of .   Solution. (Three cases, decided by the sign of . Take first and solve for . For the surfaces are the hyperboloids of ; decide the number of sheets not by drawing but by asking, for each , which values of are possible rearrange so that one side is a square and see whether it can vanish.)     Blank box in three labelled rows, one for each sign of the constant c, for describing the corresponding level surface.     Level surfaces of . For the surface is a hyperboloid of one sheet, for it is a cone, and for it is a hyperboloid of two sheets.    Three surfaces side by side. On the left a hyperboloid of one sheet, a connected surface pinched in at the middle like a cooling tower. In the middle a double cone meeting at a point at the origin. On the right a hyperboloid of two sheets, consisting of two separate bowls, one opening upwards above the origin and one opening downwards below it.       animates the transition. Watch what happens to the surface as passes through zero, and check it against the three cases you just wrote down.    The same three cases, animated. As passes through zero the hyperboloid of two sheets closes up into the cone and then opens out into the hyperboloid of one sheet.       "
},
{
  "id": "subsec-skel-fsv-level-surfaces-2",
  "level": "2",
  "url": "subsec-skel-fsv-level-surfaces.html#subsec-skel-fsv-level-surfaces-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "level surfaces "
},
{
  "id": "fig-skel-fsv-level-spheres",
  "level": "2",
  "url": "subsec-skel-fsv-level-surfaces.html#fig-skel-fsv-level-spheres",
  "type": "Figure",
  "number": "4.1.9",
  "title": "",
  "body": " The level surfaces of are spheres. Shown here are , , and , cut away so the inner ones are visible.    Three concentric spheres of radii one, two and three, drawn cut away so that the smaller spheres inside can be seen. Each sphere is a level surface on which the function x squared plus y squared plus z squared is constant.     "
},
{
  "id": "ex-skel-fsv-level-surfaces",
  "level": "2",
  "url": "subsec-skel-fsv-level-surfaces.html#ex-skel-fsv-level-surfaces",
  "type": "Example",
  "number": "4.1.10",
  "title": "Level Surfaces of a Function of Three Variables.",
  "body": " Level Surfaces of a Function of Three Variables   Describe the level surfaces of .   Solution. (Three cases, decided by the sign of . Take first and solve for . For the surfaces are the hyperboloids of ; decide the number of sheets not by drawing but by asking, for each , which values of are possible rearrange so that one side is a square and see whether it can vanish.)     Blank box in three labelled rows, one for each sign of the constant c, for describing the corresponding level surface.     Level surfaces of . For the surface is a hyperboloid of one sheet, for it is a cone, and for it is a hyperboloid of two sheets.    Three surfaces side by side. On the left a hyperboloid of one sheet, a connected surface pinched in at the middle like a cooling tower. In the middle a double cone meeting at a point at the origin. On the right a hyperboloid of two sheets, consisting of two separate bowls, one opening upwards above the origin and one opening downwards below it.       animates the transition. Watch what happens to the surface as passes through zero, and check it against the three cases you just wrote down.    The same three cases, animated. As passes through zero the hyperboloid of two sheets closes up into the cone and then opens out into the hyperboloid of one sheet.      "
},
{
  "id": "subsec-skel-lim-two-variable",
  "level": "1",
  "url": "subsec-skel-lim-two-variable.html",
  "type": "Subsection",
  "number": "4.2.1",
  "title": "Limits of Two-Variable Functions",
  "body": " Limits of Two-Variable Functions  For , we could ask what value the function approaches when approaches , and there were two possible directions (from the left and from the right) to approach , which we denoted by and . If , then .   For there are only two ways to approach : from the left and from the right. When both one-sided limits agree, their common value is .     f(x) = 1.8 + 0.42*(x-2.2) - 0.18*(x-2.2)^2  curve(t) = (t, f(t))   left(t) = (2.2 - 1.05*(1-t), f(2.2 - 1.05*(1-t)))  right(t) = (2.2 + 1.15*(1-t), f(2.2 + 1.15*(1-t)))   xleft(t) = (1.15 + 0.93*t, 0)  xright(t) = (3.35 - 1.03*t, 0)             f(x) \\to L    f(x) \\to L    x \\to a^-    x \\to a^+   a  L   y=f(x)                  In two variables the situation is richer, because there are infinitely many directions, and indeed infinitely many curved paths, along which a point can approach . This section makes that precise and develops the tools for computing such limits, and for showing that a limit fails to exist.   shows a few of the infinitely many paths along which a point can approach . With that picture in front of you, write down what it takes for the limit to exist, and what it takes to show that it does not.   A few of the infinitely many paths along which a point can approach . The paths may be straight lines or curves, and they may arrive from any direction.      p1(t) = (1.55 + 0.38*(1-t)*sin(4*(1-t)), 1.0 + 1.65*(1-t))  p2(t) = (1.55 - 1.45*(1-t), 1.0 + 0.85*(1-t)^2)  p3(t) = (1.55 + 1.85*(1-t), 1.0 + 0.80*(1-t)^2)  p4(t) = (1.55 + 1.55*(1-t) - 0.30*(1-t)^2, 1.0 - 0.95*(1-t))            (a,b)    a    b                 (One of the two is a statement about every path and the other about just two of them; that asymmetry is the whole working method of this section, so make it explicit. Then say why the one-variable test, checking the limit from the left and from the right, is not enough here.)     Blank box in three rows, for the condition under which the limit exists, for the way to show it does not, and for why the one-variable test does not carry over.     A Limit That Does Not Exist   Consider the function . Does exist?   Solution. (Substituting gives , so approach along the three paths drawn in instead. Restrict to each path first along it becomes a function of alone and notice that each restriction is constant , so no limit needs taking. Then apply the test you wrote down above.)     Blank box in four rows, one for the function restricted to each of the three paths and one for the conclusion about the limit.     Three paths of approach to the origin for . The function is constantly along the two axes and constantly along the line , so no single value is approached and the limit does not exist.     diag(t) = (t, t)         y=x    f=\\tfrac12    f=0    f=0   x  y                puts those same three paths on the surface itself. Click a path on the floor of the figure, or the matching button beneath it, and the piece of the surface above that path is drawn in. Use it to check the three values you found, and say in one line what the picture shows about why no single limit exists.    The three paths of , lifted onto the surface . Choosing or lifts to a path at height , while lifts to one at height , so the two approaches deliver two different numbers and the limit cannot exist.       The path from , lifted onto the surface. Since for , the lifted path approaches height . The domain path is shown on a lower reference plane to separate it from its surface trace; the open circle marks a limiting position where the function is undefined.   A rotatable surface with the path y=0 highlighted and its trace at height zero.  The surface is z equals x y divided by x squared plus y squared, drawn over a punctured disk with a small hole at the origin. The green trace lies at height zero on both sides of the missing point over the origin. A matching path is drawn on a reference plane below the surface, with vertical guide lines connecting it to the trace. Arrows point inward from both sides. Dragging rotates the diagram.      The path from , lifted onto the surface. Since for , the lifted path approaches height . The domain path is shown on a lower reference plane to separate it from its surface trace; the open circle marks a limiting position where the function is undefined.   A rotatable surface with the path x=0 highlighted and its trace at height zero.  The surface is z equals x y divided by x squared plus y squared, drawn over a punctured disk with a small hole at the origin. The blue trace lies at height zero on both sides of the missing point over the origin. A matching path is drawn on a reference plane below the surface, with vertical guide lines connecting it to the trace. Arrows point inward from both sides. Dragging rotates the diagram.      The path from , lifted onto the surface. Since for , the lifted path approaches height . The domain path is shown on a lower reference plane to separate it from its surface trace; the open circle marks a limiting position where the function is undefined. This differs from the value along either axis, so the two-variable limit does not exist.   A rotatable surface with the path y=x highlighted and its trace at height one half.  The surface is z equals x y divided by x squared plus y squared, drawn over a punctured disk with a small hole at the origin. The gold trace lies at height one half on both sides of the missing point over the origin, unlike the height zero traces along the axes. A matching path is drawn on a reference plane below the surface, with vertical guide lines connecting it to the trace. Arrows point inward from both sides. Dragging rotates the diagram.        Blank workspace for what the lifted paths reveal about the limit.       Properties of Limits   The following rules hold if , , and are real numbers and    1. Sum Rule:     2. Difference Rule:     3. Product Rule:     4. Constant Multiple Rule:  for any number    5. Quotient Rule:  , provided    6. Power Rule: If and are integers with no common factors and , then , provided is a real number. (If is even, we assume that .)     Evaluating a Limit by Direct Substitution   Evaluate    Solution. (Nothing here is indeterminate, so take the two pieces separately by direct substitution and then reassemble them. Name the rule from that lets you split the limit in the first place.)     Blank box in two rows, one for the two limits taken separately and one for recombining them with the named rule.       Evaluating a Limit by Simplifying   Evaluate    Solution. (Direct substitution gives again, but this time the expression factors: pull out of the numerator to reveal a perfect square, and factor the denominator as a difference of squares. One factor then cancels say why that is legitimate as  and what remains submits to direct substitution.)     Blank box in three rows, for factoring the quotient, for justifying the cancellation, and for the resulting limit.       Factoring and the Limit of   Evaluate    Solution. (Direct substitution gives . Factor the difference of cubes and cancel, leaving times a quotient that direct substitution handles; the first factor is a one-variable limit in . Name the rule of that recombines the two.)     Blank box in three rows, for factoring and cancelling, for the limits of the two remaining factors, and for the limit with the named rule.       Straight Lines Are Not Enough   Evaluate the following limit, or show that it does not exist.    Solution. (Shift the point to the origin with , . Find what every straight line through gives, including the vertical one, then try a curve along which the two terms of the denominator are equal, and conclude.)     Blank box in four rows, for the function after shifting the point to the origin, for its limit along straight lines, for its limit along a curve, and for the conclusion.      "
},
{
  "id": "fig-skel-lim-one-variable",
  "level": "2",
  "url": "subsec-skel-lim-two-variable.html#fig-skel-lim-one-variable",
  "type": "Figure",
  "number": "4.2.1",
  "title": "",
  "body": " For there are only two ways to approach : from the left and from the right. When both one-sided limits agree, their common value is .     f(x) = 1.8 + 0.42*(x-2.2) - 0.18*(x-2.2)^2  curve(t) = (t, f(t))   left(t) = (2.2 - 1.05*(1-t), f(2.2 - 1.05*(1-t)))  right(t) = (2.2 + 1.15*(1-t), f(2.2 + 1.15*(1-t)))   xleft(t) = (1.15 + 0.93*t, 0)  xright(t) = (3.35 - 1.03*t, 0)             f(x) \\to L    f(x) \\to L    x \\to a^-    x \\to a^+   a  L   y=f(x)                 "
},
{
  "id": "fig-skel-lim-paths",
  "level": "2",
  "url": "subsec-skel-lim-two-variable.html#fig-skel-lim-paths",
  "type": "Figure",
  "number": "4.2.2",
  "title": "",
  "body": " A few of the infinitely many paths along which a point can approach . The paths may be straight lines or curves, and they may arrive from any direction.      p1(t) = (1.55 + 0.38*(1-t)*sin(4*(1-t)), 1.0 + 1.65*(1-t))  p2(t) = (1.55 - 1.45*(1-t), 1.0 + 0.85*(1-t)^2)  p3(t) = (1.55 + 1.85*(1-t), 1.0 + 0.80*(1-t)^2)  p4(t) = (1.55 + 1.55*(1-t) - 0.30*(1-t)^2, 1.0 - 0.95*(1-t))            (a,b)    a    b                "
},
{
  "id": "ex-skel-lim-dne",
  "level": "2",
  "url": "subsec-skel-lim-two-variable.html#ex-skel-lim-dne",
  "type": "Example",
  "number": "4.2.3",
  "title": "A Limit That Does Not Exist.",
  "body": " A Limit That Does Not Exist   Consider the function . Does exist?   Solution. (Substituting gives , so approach along the three paths drawn in instead. Restrict to each path first along it becomes a function of alone and notice that each restriction is constant , so no limit needs taking. Then apply the test you wrote down above.)     Blank box in four rows, one for the function restricted to each of the three paths and one for the conclusion about the limit.     Three paths of approach to the origin for . The function is constantly along the two axes and constantly along the line , so no single value is approached and the limit does not exist.     diag(t) = (t, t)         y=x    f=\\tfrac12    f=0    f=0   x  y                puts those same three paths on the surface itself. Click a path on the floor of the figure, or the matching button beneath it, and the piece of the surface above that path is drawn in. Use it to check the three values you found, and say in one line what the picture shows about why no single limit exists.    The three paths of , lifted onto the surface . Choosing or lifts to a path at height , while lifts to one at height , so the two approaches deliver two different numbers and the limit cannot exist.       The path from , lifted onto the surface. Since for , the lifted path approaches height . The domain path is shown on a lower reference plane to separate it from its surface trace; the open circle marks a limiting position where the function is undefined.   A rotatable surface with the path y=0 highlighted and its trace at height zero.  The surface is z equals x y divided by x squared plus y squared, drawn over a punctured disk with a small hole at the origin. The green trace lies at height zero on both sides of the missing point over the origin. A matching path is drawn on a reference plane below the surface, with vertical guide lines connecting it to the trace. Arrows point inward from both sides. Dragging rotates the diagram.      The path from , lifted onto the surface. Since for , the lifted path approaches height . The domain path is shown on a lower reference plane to separate it from its surface trace; the open circle marks a limiting position where the function is undefined.   A rotatable surface with the path x=0 highlighted and its trace at height zero.  The surface is z equals x y divided by x squared plus y squared, drawn over a punctured disk with a small hole at the origin. The blue trace lies at height zero on both sides of the missing point over the origin. A matching path is drawn on a reference plane below the surface, with vertical guide lines connecting it to the trace. Arrows point inward from both sides. Dragging rotates the diagram.      The path from , lifted onto the surface. Since for , the lifted path approaches height . The domain path is shown on a lower reference plane to separate it from its surface trace; the open circle marks a limiting position where the function is undefined. This differs from the value along either axis, so the two-variable limit does not exist.   A rotatable surface with the path y=x highlighted and its trace at height one half.  The surface is z equals x y divided by x squared plus y squared, drawn over a punctured disk with a small hole at the origin. The gold trace lies at height one half on both sides of the missing point over the origin, unlike the height zero traces along the axes. A matching path is drawn on a reference plane below the surface, with vertical guide lines connecting it to the trace. Arrows point inward from both sides. Dragging rotates the diagram.        Blank workspace for what the lifted paths reveal about the limit.     "
},
{
  "id": "thm-skel-lim-properties",
  "level": "2",
  "url": "subsec-skel-lim-two-variable.html#thm-skel-lim-properties",
  "type": "Theorem",
  "number": "4.2.9",
  "title": "Properties of Limits.",
  "body": " Properties of Limits   The following rules hold if , , and are real numbers and    1. Sum Rule:     2. Difference Rule:     3. Product Rule:     4. Constant Multiple Rule:  for any number    5. Quotient Rule:  , provided    6. Power Rule: If and are integers with no common factors and , then , provided is a real number. (If is even, we assume that .)   "
},
{
  "id": "ex-skel-lim-substitution",
  "level": "2",
  "url": "subsec-skel-lim-two-variable.html#ex-skel-lim-substitution",
  "type": "Example",
  "number": "4.2.10",
  "title": "Evaluating a Limit by Direct Substitution.",
  "body": " Evaluating a Limit by Direct Substitution   Evaluate    Solution. (Nothing here is indeterminate, so take the two pieces separately by direct substitution and then reassemble them. Name the rule from that lets you split the limit in the first place.)     Blank box in two rows, one for the two limits taken separately and one for recombining them with the named rule.     "
},
{
  "id": "ex-skel-lim-simplify",
  "level": "2",
  "url": "subsec-skel-lim-two-variable.html#ex-skel-lim-simplify",
  "type": "Example",
  "number": "4.2.11",
  "title": "Evaluating a Limit by Simplifying.",
  "body": " Evaluating a Limit by Simplifying   Evaluate    Solution. (Direct substitution gives again, but this time the expression factors: pull out of the numerator to reveal a perfect square, and factor the denominator as a difference of squares. One factor then cancels say why that is legitimate as  and what remains submits to direct substitution.)     Blank box in three rows, for factoring the quotient, for justifying the cancellation, and for the resulting limit.     "
},
{
  "id": "ex-skel-lim-sine-factor",
  "level": "2",
  "url": "subsec-skel-lim-two-variable.html#ex-skel-lim-sine-factor",
  "type": "Example",
  "number": "4.2.12",
  "title": "Factoring and the Limit of <span class=\"process-math\">\\(\\frac{\\sin u}{u}\\)<\/span>.",
  "body": " Factoring and the Limit of   Evaluate    Solution. (Direct substitution gives . Factor the difference of cubes and cancel, leaving times a quotient that direct substitution handles; the first factor is a one-variable limit in . Name the rule of that recombines the two.)     Blank box in three rows, for factoring and cancelling, for the limits of the two remaining factors, and for the limit with the named rule.     "
},
{
  "id": "ex-skel-lim-curved-path",
  "level": "2",
  "url": "subsec-skel-lim-two-variable.html#ex-skel-lim-curved-path",
  "type": "Example",
  "number": "4.2.13",
  "title": "Straight Lines Are Not Enough.",
  "body": " Straight Lines Are Not Enough   Evaluate the following limit, or show that it does not exist.    Solution. (Shift the point to the origin with , . Find what every straight line through gives, including the vertical one, then try a curve along which the two terms of the denominator are equal, and conclude.)     Blank box in four rows, for the function after shifting the point to the origin, for its limit along straight lines, for its limit along a curve, and for the conclusion.     "
},
{
  "id": "subsec-skel-lim-continuity",
  "level": "1",
  "url": "subsec-skel-lim-continuity.html",
  "type": "Subsection",
  "number": "4.2.2",
  "title": "Continuity",
  "body": " Continuity   Continuity at a Point and on the Domain   A function is continuous at the point  if   1.  is defined at ,   2.  exists,   3.  .  A function is continuous if it is continuous at every point of its domain.     Continuity of   Show that the function is continuous everywhere except at .   Solution. (Two separate arguments. Away from the origin, say what kind of function this is and which rule of then settles continuity in one step. At the origin, the work is again with a factor of ; give the two paths and the value along each, and name the condition of that fails.)     Blank box in three rows, for continuity away from the origin, for the two paths at the origin, and for the condition of the definition that fails.       Continuity of   Show that the function is discontinuous at .   Solution. (Start with the whole family of straight lines at once, keeping as a letter; simplify and take . You should get the same answer for every  which is exactly why this example is here, so say what it does not prove. Then look at the degrees in the denominator to see which curved path would make the two terms balance, and try it.)     Blank box in four rows, for the function along the family of straight lines, for what that computation fails to prove, for a curved path that gives a different value, and for the conclusion.     Every straight line through the origin gives the limit , but along the parabola the function is constantly . A limit must agree along all paths, not merely all straight ones.     par(t) = (t^2, t)             x=y^2:\\; f=\\tfrac12    y=mx:\\; f\\to 0   x  y              There is a second route to the same conclusion. Give it. (Once you know the value along the curved path, you do not need a second path at all: compare that value with and use condition 3 of directly.)     Blank workspace for the alternative argument that the function is discontinuous at the origin.       Choosing to Make a Function Continuous   Find so that is continuous everywhere.   Solution. (Factor the numerator as a difference of squares and cancel, saying why that is allowed away from . Take the limit of what remains, choose by condition 3 of , and say why every other point is already fine.)     Blank box in three rows, for factoring and cancelling, for the limit at (1,2), and for the value of c with a word on the other points.      "
},
{
  "id": "def-skel-continuity-two-variables",
  "level": "2",
  "url": "subsec-skel-lim-continuity.html#def-skel-continuity-two-variables",
  "type": "Definition",
  "number": "4.2.14",
  "title": "Continuity at a Point and on the Domain.",
  "body": " Continuity at a Point and on the Domain   A function is continuous at the point  if   1.  is defined at ,   2.  exists,   3.  .  A function is continuous if it is continuous at every point of its domain.   "
},
{
  "id": "ex-skel-cont-2xy",
  "level": "2",
  "url": "subsec-skel-lim-continuity.html#ex-skel-cont-2xy",
  "type": "Example",
  "number": "4.2.15",
  "title": "Continuity of <span class=\"process-math\">\\(\\frac{2xy}{x^2+y^2}\\)<\/span>.",
  "body": " Continuity of   Show that the function is continuous everywhere except at .   Solution. (Two separate arguments. Away from the origin, say what kind of function this is and which rule of then settles continuity in one step. At the origin, the work is again with a factor of ; give the two paths and the value along each, and name the condition of that fails.)     Blank box in three rows, for continuity away from the origin, for the two paths at the origin, and for the condition of the definition that fails.     "
},
{
  "id": "ex-skel-cont-xy2",
  "level": "2",
  "url": "subsec-skel-lim-continuity.html#ex-skel-cont-xy2",
  "type": "Example",
  "number": "4.2.16",
  "title": "Continuity of <span class=\"process-math\">\\(\\frac{xy^2}{x^2+y^4}\\)<\/span>.",
  "body": " Continuity of   Show that the function is discontinuous at .   Solution. (Start with the whole family of straight lines at once, keeping as a letter; simplify and take . You should get the same answer for every  which is exactly why this example is here, so say what it does not prove. Then look at the degrees in the denominator to see which curved path would make the two terms balance, and try it.)     Blank box in four rows, for the function along the family of straight lines, for what that computation fails to prove, for a curved path that gives a different value, and for the conclusion.     Every straight line through the origin gives the limit , but along the parabola the function is constantly . A limit must agree along all paths, not merely all straight ones.     par(t) = (t^2, t)             x=y^2:\\; f=\\tfrac12    y=mx:\\; f\\to 0   x  y              There is a second route to the same conclusion. Give it. (Once you know the value along the curved path, you do not need a second path at all: compare that value with and use condition 3 of directly.)     Blank workspace for the alternative argument that the function is discontinuous at the origin.     "
},
{
  "id": "ex-skel-cont-find-c",
  "level": "2",
  "url": "subsec-skel-lim-continuity.html#ex-skel-cont-find-c",
  "type": "Example",
  "number": "4.2.18",
  "title": "Choosing <span class=\"process-math\">\\(c\\)<\/span> to Make a Function Continuous.",
  "body": " Choosing to Make a Function Continuous   Find so that is continuous everywhere.   Solution. (Factor the numerator as a difference of squares and cancel, saying why that is allowed away from . Take the limit of what remains, choose by condition 3 of , and say why every other point is already fine.)     Blank box in three rows, for factoring and cancelling, for the limit at (1,2), and for the value of c with a word on the other points.     "
},
{
  "id": "subsec-skel-pd-definition",
  "level": "1",
  "url": "subsec-skel-pd-definition.html",
  "type": "Subsection",
  "number": "4.3.1",
  "title": "Definition of Partial Derivatives",
  "body": " Definition of Partial Derivatives  Consider the point on the surface , and the two curves through it cut by the vertical planes and . Each is drawn on its own below, with its tangent line at : for the first and for the second.   The curve cut from the surface by the vertical plane , and its tangent line at . The slope of that tangent line is .    A grey surface with a green curve drawn on it through a magenta point P. The curve is the trace of the surface in the plane y equals y nought, and a blue tangent line touches it at P. A legend in the top left corner names the surface, the curve, the tangent line and the point P.       Asymptote copy of : the curve and its tangent line in the plane . The tangent slope at is .   A grey surface with a green trace, a blue tangent line, and a magenta point P.  The surface z equals 3 minus one quarter x squared minus 0.45 y squared. The trace holds y fixed at 0.5 and passes through P at (0.5, 0.5, 2.825). Its tangent line at P has slope minus 0.25.      The curve cut from the surface by the vertical plane , and its tangent line at . The slope of that tangent line is .    A grey surface with an amber curve drawn on it through a magenta point P. The curve is the trace of the surface in the plane x equals x nought, and a dark red tangent line touches it at P. A legend in the top left corner names the surface, the curve, the tangent line and the point P.       Asymptote copy of : the curve and its tangent line in the plane . The tangent slope at is .   A grey surface with an amber trace, a purple tangent line, and a magenta point P.  The surface z equals 3 minus one quarter x squared minus 0.45 y squared. The trace holds x fixed at 0.5 and passes through P at (0.5, 0.5, 2.825). Its tangent line at P has slope minus 0.45.     Write down the limit definition of each of the two slopes. (Both are the ordinary difference quotient you already know, with one input held still: for , freeze at and give an increment . Say which of the two figures each one belongs to, and which variable is doing the moving.)     Blank box in two rows, one for the limit definition of each of the two partial derivatives.     The Partial Derivatives        builds both pictures up one piece at a time the surface, the cutting plane, the parabola it cuts out, and the tangent line to that parabola first in the plane and then in the plane , closing with both in place. Use it to check the two limits you just wrote down.   The two partial derivatives at , built one at a time: the cut by with its green parabola and blue tangent line of slope , then the cut by with its amber parabola and red tangent line of slope , and finally the two together.    In practice we never evaluate those limits. Say what we do instead. (Compare with the one-variable definition: if never changes, then is a function of alone. State the resulting rule for each variable in a single sentence.)     Blank box in two rows, for the practical rule for computing each partial derivative.     Partial Derivatives as Ordinary Derivatives       Here are some common notations for the partial derivative with respect to : Note that similar notation can be used for the partial derivative with respect to any variable such as and .   is to work by hand: the same surface, the same point and the same two cuts, but you choose which plane slices the surface, watch the parabola it leaves and the tangent line to that parabola at , and turn the picture to see each tangent line at its true steepness.    , to cut open yourself. The plane cuts the green parabola out of the surface, and the blue tangent line to it at has slope , the rate of change of in the -direction; the plane cuts the amber parabola , and the red tangent line to it at has slope , the rate of change of in the -direction.    "
},
{
  "id": "fig-skel-pd-tangent-x",
  "level": "2",
  "url": "subsec-skel-pd-definition.html#fig-skel-pd-tangent-x",
  "type": "Figure",
  "number": "4.3.1",
  "title": "",
  "body": " The curve cut from the surface by the vertical plane , and its tangent line at . The slope of that tangent line is .    A grey surface with a green curve drawn on it through a magenta point P. The curve is the trace of the surface in the plane y equals y nought, and a blue tangent line touches it at P. A legend in the top left corner names the surface, the curve, the tangent line and the point P.     "
},
{
  "id": "fig-skel-pd-tangent-x-asymptote",
  "level": "2",
  "url": "subsec-skel-pd-definition.html#fig-skel-pd-tangent-x-asymptote",
  "type": "Figure",
  "number": "4.3.2",
  "title": "",
  "body": " Asymptote copy of : the curve and its tangent line in the plane . The tangent slope at is .   A grey surface with a green trace, a blue tangent line, and a magenta point P.  The surface z equals 3 minus one quarter x squared minus 0.45 y squared. The trace holds y fixed at 0.5 and passes through P at (0.5, 0.5, 2.825). Its tangent line at P has slope minus 0.25.    "
},
{
  "id": "fig-skel-pd-tangent-y",
  "level": "2",
  "url": "subsec-skel-pd-definition.html#fig-skel-pd-tangent-y",
  "type": "Figure",
  "number": "4.3.3",
  "title": "",
  "body": " The curve cut from the surface by the vertical plane , and its tangent line at . The slope of that tangent line is .    A grey surface with an amber curve drawn on it through a magenta point P. The curve is the trace of the surface in the plane x equals x nought, and a dark red tangent line touches it at P. A legend in the top left corner names the surface, the curve, the tangent line and the point P.     "
},
{
  "id": "fig-skel-pd-tangent-y-asymptote",
  "level": "2",
  "url": "subsec-skel-pd-definition.html#fig-skel-pd-tangent-y-asymptote",
  "type": "Figure",
  "number": "4.3.4",
  "title": "",
  "body": " Asymptote copy of : the curve and its tangent line in the plane . The tangent slope at is .   A grey surface with an amber trace, a purple tangent line, and a magenta point P.  The surface z equals 3 minus one quarter x squared minus 0.45 y squared. The trace holds x fixed at 0.5 and passes through P at (0.5, 0.5, 2.825). Its tangent line at P has slope minus 0.45.    "
},
{
  "id": "fig-skel-pd-two-tangents-video",
  "level": "2",
  "url": "subsec-skel-pd-definition.html#fig-skel-pd-two-tangents-video",
  "type": "Figure",
  "number": "4.3.5",
  "title": "",
  "body": " The two partial derivatives at , built one at a time: the cut by with its green parabola and blue tangent line of slope , then the cut by with its amber parabola and red tangent line of slope , and finally the two together.   "
},
{
  "id": "fig-skel-pd-two-tangents-interactive",
  "level": "2",
  "url": "subsec-skel-pd-definition.html#fig-skel-pd-two-tangents-interactive",
  "type": "Figure",
  "number": "4.3.6",
  "title": "",
  "body": "  , to cut open yourself. The plane cuts the green parabola out of the surface, and the blue tangent line to it at has slope , the rate of change of in the -direction; the plane cuts the amber parabola , and the red tangent line to it at has slope , the rate of change of in the -direction.   "
},
{
  "id": "subsec-skel-pd-examples",
  "level": "1",
  "url": "subsec-skel-pd-examples.html",
  "type": "Subsection",
  "number": "4.3.2",
  "title": "Examples",
  "body": " Examples   Partial Derivatives of   Consider the function and evaluate the following partial derivatives at the point .       Solution. (Do it twice. First straight from the definitions and : freeze one variable, give the other an increment , and simplify the numerator before dividing every term left carries a factor of . Then again by and , holding the other variable constant, and check the two routes agree. This is the surface of ; finish by saying what the two numbers say about it at that point, and why symmetry made them equal.)     Blank box in three rows, for each partial derivative and its value, and for their geometric meaning.       A Quotient with a Trigonometric Term   Consider the function and evaluate the following partial derivatives at the point .       Solution. (For the numerator is a constant, so only the reciprocal needs differentiating; for the whole thing is a quotient in . Watch that is a constant in the second case but not the first.)     Blank box in four rows, for each partial derivative and then its value at the origin.       Partial Derivatives as Slopes on a Surface   Consider the elliptic paraboloid . Evaluate and and explain what these numbers represent.   Solution. (Compute both partials as before. Then, for each, substitute the fixed value to get the equation of the trace curve in that vertical plane, and say which curve of and it is. Compare the two slopes: one tangent line is steeper, and the coefficients in say why.)     Blank box in four rows, for each partial derivative with its trace curve, for the meaning of the numbers, and for the comparison of the two slopes.     The trace cut from by the plane is the parabola . Its tangent line at has slope .    A tall dome shaped surface cut by the vertical plane y equals one. The curve of intersection is drawn in dark blue and labelled C one, and a magenta tangent line touches it at the point 1, 1, 1. A two-line legend across the top names the surface, the cutting plane, the curve, the tangent line and the point.       The trace cut from by the plane is the parabola . Its tangent line at has slope .    The same dome shaped surface, now cut by the vertical plane x equals one. The curve of intersection is drawn in dark blue and labelled C two, and a magenta tangent line touches it at the point 1, 1, 1. This tangent line is noticeably steeper than the one in the previous figure. A two-line legend across the top names the surface, the cutting plane, the curve, the tangent line and the point.       puts the two slices in one picture you can cut open yourself: choose a plane, watch the parabola it leaves on the dome, and see the tangent line appear at . Use it to confirm the comparison you just made the surface should fall away twice as fast in one direction as the other.     and , to cut open. The slice leaves the parabola with tangent slope at ; the slice leaves with tangent slope .       "
},
{
  "id": "ex-skel-pd-paraboloid",
  "level": "2",
  "url": "subsec-skel-pd-examples.html#ex-skel-pd-paraboloid",
  "type": "Example",
  "number": "4.3.7",
  "title": "Partial Derivatives of <span class=\"process-math\">\\(1-x^2-y^2\\)<\/span>.",
  "body": " Partial Derivatives of   Consider the function and evaluate the following partial derivatives at the point .       Solution. (Do it twice. First straight from the definitions and : freeze one variable, give the other an increment , and simplify the numerator before dividing every term left carries a factor of . Then again by and , holding the other variable constant, and check the two routes agree. This is the surface of ; finish by saying what the two numbers say about it at that point, and why symmetry made them equal.)     Blank box in three rows, for each partial derivative and its value, and for their geometric meaning.     "
},
{
  "id": "ex-skel-pd-quotient",
  "level": "2",
  "url": "subsec-skel-pd-examples.html#ex-skel-pd-quotient",
  "type": "Example",
  "number": "4.3.8",
  "title": "A Quotient with a Trigonometric Term.",
  "body": " A Quotient with a Trigonometric Term   Consider the function and evaluate the following partial derivatives at the point .       Solution. (For the numerator is a constant, so only the reciprocal needs differentiating; for the whole thing is a quotient in . Watch that is a constant in the second case but not the first.)     Blank box in four rows, for each partial derivative and then its value at the origin.     "
},
{
  "id": "ex-skel-pd-elliptic",
  "level": "2",
  "url": "subsec-skel-pd-examples.html#ex-skel-pd-elliptic",
  "type": "Example",
  "number": "4.3.9",
  "title": "Partial Derivatives as Slopes on a Surface.",
  "body": " Partial Derivatives as Slopes on a Surface   Consider the elliptic paraboloid . Evaluate and and explain what these numbers represent.   Solution. (Compute both partials as before. Then, for each, substitute the fixed value to get the equation of the trace curve in that vertical plane, and say which curve of and it is. Compare the two slopes: one tangent line is steeper, and the coefficients in say why.)     Blank box in four rows, for each partial derivative with its trace curve, for the meaning of the numbers, and for the comparison of the two slopes.     The trace cut from by the plane is the parabola . Its tangent line at has slope .    A tall dome shaped surface cut by the vertical plane y equals one. The curve of intersection is drawn in dark blue and labelled C one, and a magenta tangent line touches it at the point 1, 1, 1. A two-line legend across the top names the surface, the cutting plane, the curve, the tangent line and the point.       The trace cut from by the plane is the parabola . Its tangent line at has slope .    The same dome shaped surface, now cut by the vertical plane x equals one. The curve of intersection is drawn in dark blue and labelled C two, and a magenta tangent line touches it at the point 1, 1, 1. This tangent line is noticeably steeper than the one in the previous figure. A two-line legend across the top names the surface, the cutting plane, the curve, the tangent line and the point.       puts the two slices in one picture you can cut open yourself: choose a plane, watch the parabola it leaves on the dome, and see the tangent line appear at . Use it to confirm the comparison you just made the surface should fall away twice as fast in one direction as the other.     and , to cut open. The slice leaves the parabola with tangent slope at ; the slice leaves with tangent slope .      "
},
{
  "id": "subsec-skel-pd-second-derivatives",
  "level": "1",
  "url": "subsec-skel-pd-second-derivatives.html",
  "type": "Subsection",
  "number": "4.3.3",
  "title": "Second Derivatives and the Mixed Derivative Theorem",
  "body": " Second Derivatives and the Mixed Derivative Theorem  We also define second derivatives such as by which we mean that we first differentiate with respect to and then with respect to . We can alternatively denote such a second derivative by . Likewise means that we differentiate with respect to twice, and we can alternatively denote such a second derivative by .   Computing Second Partial Derivatives   Consider the function and evaluate the following partial derivatives.        Solution. (Mind the order: in the subscript notation the left letter is differentiated first. Parts A and B start from different first derivatives, so do them independently and then compare the answers the comparison is the point of the exercise. Both need the product rule at the second step.)     Blank box in four rows, for the two first derivatives and then for each of the three second derivatives.       The Mixed Derivative Theorem (Clairaut's Theorem)   If and its partial derivatives , , , and are defined throughout an open region containing a point and are all continuous at , then     Why should the order of differentiation not matter? There is a geometric reason, with no derivative rules involved at all. Work it out. (Start at , step in the -direction and in the -direction, and write down the four heights of the surface above the corners of the resulting rectangle. Group them by the two edges running in the -direction: the difference of those two rises measures how changes as increases. Then group the same four heights by the two edges running in the -direction instead. Both groupings collapse to one four-corner sum ; write it out and notice how it treats and . Then let .)     Blank box in four rows, for the four corner heights, for grouping them along each pair of edges, and for the common four-corner sum and its limit.     Why : the four heights of the surface over the corners of a small rectangle with sides and . Differencing along the two -edges (green, with blue rises) gives approximately ; differencing along the two -edges (amber, with red rises) gives approximately . Both are the same four-corner sum , so shrinking the rectangle to the point gives .    Check against your answers to parts A and B of , and say what practical freedom the theorem gives you.     Blank box in two rows, one for why the two mixed partials agreed and one for the freedom the theorem gives.     Choosing the Convenient Order   Consider and calculate .   Solution. (Do not differentiate in the order the subscript suggests. Look at the second term: it depends on alone, so one of the two orders kills it immediately, and says you are entitled to use that order instead. State which order you chose and why before computing.)     Blank box in three rows, for the order of differentiation chosen with its justification, for the first derivative, and for the resulting mixed partial.      "
},
{
  "id": "ex-skel-pd-second",
  "level": "2",
  "url": "subsec-skel-pd-second-derivatives.html#ex-skel-pd-second",
  "type": "Example",
  "number": "4.3.13",
  "title": "Computing Second Partial Derivatives.",
  "body": " Computing Second Partial Derivatives   Consider the function and evaluate the following partial derivatives.        Solution. (Mind the order: in the subscript notation the left letter is differentiated first. Parts A and B start from different first derivatives, so do them independently and then compare the answers the comparison is the point of the exercise. Both need the product rule at the second step.)     Blank box in four rows, for the two first derivatives and then for each of the three second derivatives.     "
},
{
  "id": "thm-skel-mixed-derivative",
  "level": "2",
  "url": "subsec-skel-pd-second-derivatives.html#thm-skel-mixed-derivative",
  "type": "Theorem",
  "number": "4.3.14",
  "title": "The Mixed Derivative Theorem (Clairaut’s Theorem).",
  "body": " The Mixed Derivative Theorem (Clairaut's Theorem)   If and its partial derivatives , , , and are defined throughout an open region containing a point and are all continuous at , then    "
},
{
  "id": "fig-skel-pd-mixed-commute-video",
  "level": "2",
  "url": "subsec-skel-pd-second-derivatives.html#fig-skel-pd-mixed-commute-video",
  "type": "Figure",
  "number": "4.3.15",
  "title": "",
  "body": " Why : the four heights of the surface over the corners of a small rectangle with sides and . Differencing along the two -edges (green, with blue rises) gives approximately ; differencing along the two -edges (amber, with red rises) gives approximately . Both are the same four-corner sum , so shrinking the rectangle to the point gives .   "
},
{
  "id": "ex-skel-pd-mixed-shortcut",
  "level": "2",
  "url": "subsec-skel-pd-second-derivatives.html#ex-skel-pd-mixed-shortcut",
  "type": "Example",
  "number": "4.3.16",
  "title": "Choosing the Convenient Order.",
  "body": " Choosing the Convenient Order   Consider and calculate .   Solution. (Do not differentiate in the order the subscript suggests. Look at the second term: it depends on alone, so one of the two orders kills it immediately, and says you are entitled to use that order instead. State which order you chose and why before computing.)     Blank box in three rows, for the order of differentiation chosen with its justification, for the first derivative, and for the resulting mixed partial.     "
},
{
  "id": "subsec-skel-cr-one-independent",
  "level": "1",
  "url": "subsec-skel-cr-one-independent.html",
  "type": "Subsection",
  "number": "4.4.1",
  "title": "One Independent Variable",
  "body": " One Independent Variable   Chain Rule for Functions of Two Independent Variables   Consider the two-variable function . If the following conditions are satisfied:   1.  has continuous partial derivatives and ,   2.  and are differentiable functions of ,  then the function is a differentiable function of and      Tree diagram for . There are two paths from down to , one through and one through , and the chain rule adds one term for each.               w=f(x,y)    x    y    t    \\frac{\\partial f}{\\partial x}    \\frac{\\partial f}{\\partial y}    \\frac{dx}{dt}    \\frac{dy}{dt}                   is how to remember that formula without memorizing it. Work out the reading rule, and label the parts. (Which variable is dependent , which are intermediate , and which is independent ? Then describe how to get from the picture to : something happens along each path, and something else happens between paths. Count the paths and compare with the number of terms.)     Blank box in three rows, for naming the three kinds of variable, for the rule that turns the tree into the formula, and for the count of paths.     We now give a geometric intuition behind the chain rule : why it holds, and in particular why the two rates add , without ever finding an equation for the surface. Imagine a hiker walking over terrain whose elevation is , where measures eastward position and measures northward position. Both coordinates change with time, and , and we want to know how quickly the hiker's elevation changes .   One movement, two components (a top view with schematic contours). The hiker may walk directly from to ; we imagine going from to and then from to only to separate the two contributions to the change in elevation.             \\text{higher ground}     \\text{east}  \\text{north}         A  B  C  \\text{east: } \\Delta x  \\text{north: } \\Delta y  \\text{actual diagonal motion}                 Why splitting the motion works. The total change in elevation depends only on the starting and ending positions , not on which route we imagine between them, so we may compute it in two stages.  (Work out each stage: the elevation change from a small eastward step , then from a small northward step , each in terms of a partial derivative. Add them, divide by , and let ; compare with .)     Blank box in three rows, for the elevation change of the eastward stage, for that of the northward stage, and for their sum and the limit that gives the chain rule.     The central idea: each coordinate motion contributes to the rate of climbing, and those contributions add . A negative contribution means that component of the motion carries the hiker downhill.  We will gain a deeper understanding of this when we discuss directional derivatives, in Section 4.5, Directional Derivatives and Gradient Vectors .   The two-variable chain rule on a hill, in 3D and from above. Two hikers leave together, one walking straight to , the other east to and then north to ; they arrive together and have climbed the same amount. The video then takes the two legs one at a time and lets the step shrink to reach the chain rule.     How Fast Is the Hiker Climbing?   At a particular instant, a hiker is walking on a hill whose elevation (in meters) is , with and measured in kilometers east and north, respectively. We do not know a formula for the hill, only its slopes at the hiker's current position, At that same instant the hiker is moving east at km\/h and north at km\/h: How quickly is the hiker's elevation increasing, in meters per hour?          3\\text{ km\/h east}  4\\text{ km\/h north}  \\text{actual direction}              Solution. (Apply , keeping the eastward and northward contributions separate, and check the units. Then compare the hiker's horizontal walking speed with the vertical climbing rate: which one does the question ask for?)     Blank box in three rows, for the chain rule computation of the climbing rate, for the two contributions and the units, and for the horizontal speed compared with the climbing rate.        Pulling an Espresso Shot   As an espresso shot pours, coffee solids dissolve into the water and the cup fills. The strength of what is in the cup is its concentration  where is the mass of dissolved coffee solids in the cup (in grams) and is the volume of liquid in the cup (in milliliters). Both change during the shot, so and , with in seconds.   An espresso shot pouring into a glass cup, labelled with m of t and V of t, and a box on the cup asking C of t equals what.   A photograph of an espresso shot pouring from a machine into a clear glass cup. A label pointing at the cup reads , mass of dissolved solids (g) , a second reads , volume of liquid (mL) , and a box on the cup asks ? .    At s, At s, is the cup getting stronger or weaker, and how fast?   Solution. (Draw the tree for , , and , and write the chain rule it gives, one term per path, as in . Evaluate and at s with units, and say whether the cup is getting stronger or weaker. Then explain why: factor so that the ratio appears, say what that ratio measures, and compare it with .)     Blank box in four rows, for the tree diagram, for the chain rule for the rate of change of concentration, for the concentration and its rate at twenty seconds, and for the interpretation with the factored derivative.       Pulling an Espresso Shot, Continued   Use the same data at s as in .   What flow rate would make the strength of the cup momentarily constant at s (with , , and unchanged)? Interpret your answer.    Use a linear approximation to estimate the concentration at s.    Explain, using the tree diagram, why the chain rule for has two terms, and what each term means physically.      Solution. (For 1 , set and solve; compare the stream's concentration at that flow rate with the cup's. For 2 , step forward from with the rate you found. For 3 , evaluate each path's term separately, with units and sign, and say which physical effect each one is.)     Blank box in three rows, for the flow rate that keeps the strength constant with its interpretation, for the linear estimate of the concentration at twenty-two seconds, and for the two terms of the chain rule with their meaning.       Chain Rule for Functions of Three Independent Variables   Consider the three-variable function . If the following conditions are satisfied:   1.  has continuous partial derivatives , , and ,   2.  , , and are differentiable functions of ,  then the function is a differentiable function of and      Tree diagram for . Each of the three intermediate variables contributes one term to .                  w=f(x,y,z)    x    y    z    t    \\frac{\\partial f}{\\partial x}    \\frac{\\partial f}{\\partial y}    \\frac{\\partial f}{\\partial z}    \\frac{dx}{dt}    \\frac{dy}{dt}    \\frac{dz}{dt}                 Pulling an Americano   Some espresso machines make an Americano by adding hot water to the cup while the shot is still pouring. The cup now holds the espresso of together with the added water, so its concentration is where is the mass of dissolved coffee solids in the cup (in grams), is the volume of espresso (in milliliters), and is the volume of added hot water (in milliliters). All three change during the shot, so , and , with in seconds. At s, At s, is the cup getting stronger or weaker, and how fast?   Solution. (Draw the tree for , , , and , and write the chain rule it gives, one term per path, as in . Evaluate and at s with units, and say whether the cup is getting stronger or weaker. Then explain why, as in : factor so that the concentration of everything flowing into the cup appears, and compare it with .)     Blank box in four rows, for the tree diagram with three intermediate variables, for the three-term chain rule, for the concentration and its rate at twenty seconds, and for the interpretation with the factored derivative.       Pulling an Americano, Continued   Use the same data at s as in .   At what rate should the hot water flow to keep the strength of the cup momentarily constant at s (with everything else unchanged)? What happens if the water is turned off?    In this example . Explain why, and use it to redo the computation with the chain rule for two intermediate variables, .      Solution. (For 1 , set and solve for ; then redo the rate with the water off and compare the espresso stream with the cup. For 2 , say what single quantity and enter through, write as a function of two intermediate variables, and check that you get the same rate.)     Blank box in two rows, for the water flow rate that keeps the strength constant together with what happens when the water is off, and for the reduction to two intermediate variables with the recomputed rate.      "
},
{
  "id": "thm-skel-chain-rule-two-intermediate",
  "level": "2",
  "url": "subsec-skel-cr-one-independent.html#thm-skel-chain-rule-two-intermediate",
  "type": "Theorem",
  "number": "4.4.1",
  "title": "Chain Rule for Functions of Two Independent Variables.",
  "body": " Chain Rule for Functions of Two Independent Variables   Consider the two-variable function . If the following conditions are satisfied:   1.  has continuous partial derivatives and ,   2.  and are differentiable functions of ,  then the function is a differentiable function of and    "
},
{
  "id": "fig-skel-cr-tree-two",
  "level": "2",
  "url": "subsec-skel-cr-one-independent.html#fig-skel-cr-tree-two",
  "type": "Figure",
  "number": "4.4.2",
  "title": "",
  "body": " Tree diagram for . There are two paths from down to , one through and one through , and the chain rule adds one term for each.               w=f(x,y)    x    y    t    \\frac{\\partial f}{\\partial x}    \\frac{\\partial f}{\\partial y}    \\frac{dx}{dt}    \\frac{dy}{dt}                 "
},
{
  "id": "subsec-skel-cr-one-independent-4",
  "level": "2",
  "url": "subsec-skel-cr-one-independent.html#subsec-skel-cr-one-independent-4",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "dependent intermediate independent "
},
{
  "id": "subsec-skel-cr-one-independent-6",
  "level": "2",
  "url": "subsec-skel-cr-one-independent.html#subsec-skel-cr-one-independent-6",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "geometric intuition "
},
{
  "id": "fig-skel-cr-hiker-split",
  "level": "2",
  "url": "subsec-skel-cr-one-independent.html#fig-skel-cr-hiker-split",
  "type": "Figure",
  "number": "4.4.3",
  "title": "",
  "body": " One movement, two components (a top view with schematic contours). The hiker may walk directly from to ; we imagine going from to and then from to only to separate the two contributions to the change in elevation.             \\text{higher ground}     \\text{east}  \\text{north}         A  B  C  \\text{east: } \\Delta x  \\text{north: } \\Delta y  \\text{actual diagonal motion}               "
},
{
  "id": "fig-skel-cr-hiker-video",
  "level": "2",
  "url": "subsec-skel-cr-one-independent.html#fig-skel-cr-hiker-video",
  "type": "Figure",
  "number": "4.4.4",
  "title": "",
  "body": " The two-variable chain rule on a hill, in 3D and from above. Two hikers leave together, one walking straight to , the other east to and then north to ; they arrive together and have climbed the same amount. The video then takes the two legs one at a time and lets the step shrink to reach the chain rule.   "
},
{
  "id": "ex-skel-cr-hiker",
  "level": "2",
  "url": "subsec-skel-cr-one-independent.html#ex-skel-cr-hiker",
  "type": "Example",
  "number": "4.4.5",
  "title": "How Fast Is the Hiker Climbing?",
  "body": " How Fast Is the Hiker Climbing?   At a particular instant, a hiker is walking on a hill whose elevation (in meters) is , with and measured in kilometers east and north, respectively. We do not know a formula for the hill, only its slopes at the hiker's current position, At that same instant the hiker is moving east at km\/h and north at km\/h: How quickly is the hiker's elevation increasing, in meters per hour?          3\\text{ km\/h east}  4\\text{ km\/h north}  \\text{actual direction}              Solution. (Apply , keeping the eastward and northward contributions separate, and check the units. Then compare the hiker's horizontal walking speed with the vertical climbing rate: which one does the question ask for?)     Blank box in three rows, for the chain rule computation of the climbing rate, for the two contributions and the units, and for the horizontal speed compared with the climbing rate.     "
},
{
  "id": "ex-skel-cr-espresso",
  "level": "2",
  "url": "subsec-skel-cr-one-independent.html#ex-skel-cr-espresso",
  "type": "Example",
  "number": "4.4.6",
  "title": "Pulling an Espresso Shot.",
  "body": " Pulling an Espresso Shot   As an espresso shot pours, coffee solids dissolve into the water and the cup fills. The strength of what is in the cup is its concentration  where is the mass of dissolved coffee solids in the cup (in grams) and is the volume of liquid in the cup (in milliliters). Both change during the shot, so and , with in seconds.   An espresso shot pouring into a glass cup, labelled with m of t and V of t, and a box on the cup asking C of t equals what.   A photograph of an espresso shot pouring from a machine into a clear glass cup. A label pointing at the cup reads , mass of dissolved solids (g) , a second reads , volume of liquid (mL) , and a box on the cup asks ? .    At s, At s, is the cup getting stronger or weaker, and how fast?   Solution. (Draw the tree for , , and , and write the chain rule it gives, one term per path, as in . Evaluate and at s with units, and say whether the cup is getting stronger or weaker. Then explain why: factor so that the ratio appears, say what that ratio measures, and compare it with .)     Blank box in four rows, for the tree diagram, for the chain rule for the rate of change of concentration, for the concentration and its rate at twenty seconds, and for the interpretation with the factored derivative.     "
},
{
  "id": "ex-skel-cr-espresso-practice",
  "level": "2",
  "url": "subsec-skel-cr-one-independent.html#ex-skel-cr-espresso-practice",
  "type": "Example",
  "number": "4.4.7",
  "title": "Pulling an Espresso Shot, Continued.",
  "body": " Pulling an Espresso Shot, Continued   Use the same data at s as in .   What flow rate would make the strength of the cup momentarily constant at s (with , , and unchanged)? Interpret your answer.    Use a linear approximation to estimate the concentration at s.    Explain, using the tree diagram, why the chain rule for has two terms, and what each term means physically.      Solution. (For 1 , set and solve; compare the stream's concentration at that flow rate with the cup's. For 2 , step forward from with the rate you found. For 3 , evaluate each path's term separately, with units and sign, and say which physical effect each one is.)     Blank box in three rows, for the flow rate that keeps the strength constant with its interpretation, for the linear estimate of the concentration at twenty-two seconds, and for the two terms of the chain rule with their meaning.     "
},
{
  "id": "thm-skel-chain-rule-three-intermediate",
  "level": "2",
  "url": "subsec-skel-cr-one-independent.html#thm-skel-chain-rule-three-intermediate",
  "type": "Theorem",
  "number": "4.4.8",
  "title": "Chain Rule for Functions of Three Independent Variables.",
  "body": " Chain Rule for Functions of Three Independent Variables   Consider the three-variable function . If the following conditions are satisfied:   1.  has continuous partial derivatives , , and ,   2.  , , and are differentiable functions of ,  then the function is a differentiable function of and    "
},
{
  "id": "fig-skel-cr-tree-three",
  "level": "2",
  "url": "subsec-skel-cr-one-independent.html#fig-skel-cr-tree-three",
  "type": "Figure",
  "number": "4.4.9",
  "title": "",
  "body": " Tree diagram for . Each of the three intermediate variables contributes one term to .                  w=f(x,y,z)    x    y    z    t    \\frac{\\partial f}{\\partial x}    \\frac{\\partial f}{\\partial y}    \\frac{\\partial f}{\\partial z}    \\frac{dx}{dt}    \\frac{dy}{dt}    \\frac{dz}{dt}              "
},
{
  "id": "ex-skel-cr-americano",
  "level": "2",
  "url": "subsec-skel-cr-one-independent.html#ex-skel-cr-americano",
  "type": "Example",
  "number": "4.4.10",
  "title": "Pulling an Americano.",
  "body": " Pulling an Americano   Some espresso machines make an Americano by adding hot water to the cup while the shot is still pouring. The cup now holds the espresso of together with the added water, so its concentration is where is the mass of dissolved coffee solids in the cup (in grams), is the volume of espresso (in milliliters), and is the volume of added hot water (in milliliters). All three change during the shot, so , and , with in seconds. At s, At s, is the cup getting stronger or weaker, and how fast?   Solution. (Draw the tree for , , , and , and write the chain rule it gives, one term per path, as in . Evaluate and at s with units, and say whether the cup is getting stronger or weaker. Then explain why, as in : factor so that the concentration of everything flowing into the cup appears, and compare it with .)     Blank box in four rows, for the tree diagram with three intermediate variables, for the three-term chain rule, for the concentration and its rate at twenty seconds, and for the interpretation with the factored derivative.     "
},
{
  "id": "ex-skel-cr-americano-practice",
  "level": "2",
  "url": "subsec-skel-cr-one-independent.html#ex-skel-cr-americano-practice",
  "type": "Example",
  "number": "4.4.11",
  "title": "Pulling an Americano, Continued.",
  "body": " Pulling an Americano, Continued   Use the same data at s as in .   At what rate should the hot water flow to keep the strength of the cup momentarily constant at s (with everything else unchanged)? What happens if the water is turned off?    In this example . Explain why, and use it to redo the computation with the chain rule for two intermediate variables, .      Solution. (For 1 , set and solve for ; then redo the rate with the water off and compare the espresso stream with the cup. For 2 , say what single quantity and enter through, write as a function of two intermediate variables, and check that you get the same rate.)     Blank box in two rows, for the water flow rate that keeps the strength constant together with what happens when the water is off, and for the reduction to two intermediate variables with the recomputed rate.     "
},
{
  "id": "subsec-skel-cr-two-independent",
  "level": "1",
  "url": "subsec-skel-cr-two-independent.html",
  "type": "Subsection",
  "number": "4.4.2",
  "title": "Two Independent Variables",
  "body": " Two Independent Variables   Chain Rule for Two Independent and Two Intermediate Variables   Consider the two-variable function . If , , and are differentiable functions, then the partial derivatives of the function are given by      Two readings of the same tree for two independent variables. On the left, the branches leading to give ; on the right, the branches leading to give .                  w=f(x,y)  x  y  r  s   \\frac{\\partial w}{\\partial r}=\\frac{\\partial f}{\\partial x}\\frac{\\partial x}{\\partial r}+\\frac{\\partial f}{\\partial y}\\frac{\\partial y}{\\partial r}               w=f(x,y)  x  y  r  s   \\frac{\\partial w}{\\partial s}=\\frac{\\partial f}{\\partial x}\\frac{\\partial x}{\\partial s}+\\frac{\\partial f}{\\partial y}\\frac{\\partial y}{\\partial s}               Say what changed. (The tree now has two variables at the bottom, so it is read twice. State which branches you follow for each reading, and why the derivatives at the top of the tree became partial derivatives when they were ordinary ones in .)     Blank box in two rows, for how the tree is read twice and for why the derivatives are now partial derivatives.     Two Independent Variables   Consider the function , where and , and evaluate and .   Solution. (Here and are the independent variables. Lay out all six ingredient derivatives first two for , and four for and  then assemble each answer with . Finish by writing everything back in terms of and , so no or is left.)     Blank box in three rows, for the six ingredient derivatives and for each of the two partial derivatives of z.      "
},
{
  "id": "thm-skel-chain-rule-rs",
  "level": "2",
  "url": "subsec-skel-cr-two-independent.html#thm-skel-chain-rule-rs",
  "type": "Theorem",
  "number": "4.4.12",
  "title": "Chain Rule for Two Independent and Two Intermediate Variables.",
  "body": " Chain Rule for Two Independent and Two Intermediate Variables   Consider the two-variable function . If , , and are differentiable functions, then the partial derivatives of the function are given by    "
},
{
  "id": "fig-skel-cr-tree-rs",
  "level": "2",
  "url": "subsec-skel-cr-two-independent.html#fig-skel-cr-tree-rs",
  "type": "Figure",
  "number": "4.4.13",
  "title": "",
  "body": " Two readings of the same tree for two independent variables. On the left, the branches leading to give ; on the right, the branches leading to give .                  w=f(x,y)  x  y  r  s   \\frac{\\partial w}{\\partial r}=\\frac{\\partial f}{\\partial x}\\frac{\\partial x}{\\partial r}+\\frac{\\partial f}{\\partial y}\\frac{\\partial y}{\\partial r}               w=f(x,y)  x  y  r  s   \\frac{\\partial w}{\\partial s}=\\frac{\\partial f}{\\partial x}\\frac{\\partial x}{\\partial s}+\\frac{\\partial f}{\\partial y}\\frac{\\partial y}{\\partial s}              "
},
{
  "id": "ex-skel-cr-exp-sin",
  "level": "2",
  "url": "subsec-skel-cr-two-independent.html#ex-skel-cr-exp-sin",
  "type": "Example",
  "number": "4.4.14",
  "title": "Two Independent Variables.",
  "body": " Two Independent Variables   Consider the function , where and , and evaluate and .   Solution. (Here and are the independent variables. Lay out all six ingredient derivatives first two for , and four for and  then assemble each answer with . Finish by writing everything back in terms of and , so no or is left.)     Blank box in three rows, for the six ingredient derivatives and for each of the two partial derivatives of z.     "
},
{
  "id": "subsec-skel-cr-applications",
  "level": "1",
  "url": "subsec-skel-cr-applications.html",
  "type": "Subsection",
  "number": "4.4.3",
  "title": "More Examples",
  "body": " More Examples   Differentiating Along a Circle   Consider the function , where and . Evaluate .   Solution. (Do it twice. First with : the two partials of are easy, and a double-angle identity tidies the result. Then again by substituting and into first and differentiating the one-variable function that results. The two answers must agree; say what the second method shows about when the chain rule is worth using at all.)     Blank box in three rows, for the chain rule computation, for the same derivative found by substituting first, and for a comment on when each method is preferable.    Geometrically, the constraint , confines the point to the unit circle , so the composition traces a curve on the saddle , as shown in . The derivative is the rate at which the height of that curve changes; check the sign of your answer against the picture at .   The curve traced on the surface as runs around the unit circle . Marked are the points at , , and .    A saddle shaped surface, the graph of z equals x y, shaded blue where it dips below the x y plane and gold where it rises above it. A closed green curve is drawn on the surface, lying above the unit circle in the x y plane, which is drawn in dark purple. Three points on the curve are marked in magenta, red and black, corresponding to t equals zero, t equals pi over four, and t equals pi over two. A legend above the axes names the surface, the circle, the curve and the three marked points.       sets that picture moving. Send the point round the circle with the slider, or jump straight to , and ; the readout carries both the height and the rate . Check the value you computed against the reading at , and note how many times the curve climbs and falls in one trip round the circle your formula for should predict that.     , set moving. Send the point round the circle with the slider, or jump to , and : the legend gives the height of the curve and the rate at which that height is changing, which is the number the chain rule computes.        A Second Application of the Chain Rule   Consider the function , where and . Evaluate .   Solution. (Same routine as before, but here substituting first would be messy, so use . Compute the two partials and the two ordinary derivatives separately before combining, and substitute only at the very end.)     Blank box in three rows, for the four ingredient derivatives, for the assembled derivative, and for its value at t equals pi.       The Temperature Experienced by a Moving Ant   Suppose that the temperature on a metal plate is given by the function with where the temperature is measured in degrees Fahrenheit and and are each measured in feet. Now suppose that an ant is walking on the metal plate in such a way that it walks in a straight line from the point to the point .   Find parametric equations for the ant's coordinates as it walks the line from to .    What can you say about and for every value of ?    Determine the instantaneous rate of change in temperature with respect to that the ant is experiencing at the moment it is halfway from to , using your parametric equations for and . Include units on your answer.      Solution. (For a , parametrize the segment as in ; state the range of and check both endpoints. For b , the answer is a property of straight-line motion say what it is and why. For c , the tree is with in place of ; find the halfway value of first, and do not forget the units, which come from and the unit of .)     Blank box in four rows, for the parametric equations with the range of the parameter, for the observation about the two derivatives, for the rate of change of temperature, and for its value halfway along with units.       Proving an Identity with the Chain Rule   Suppose that , where is a differentiable function. Show that    Solution. (Name the intermediate variables and first, so that , and draw the tree in the box below. Notice that appears under both intermediate variables while and appear under only one each that asymmetry is what makes the identity work. Read the three partial derivatives off your tree, then form each side of the identity and compare.)     Blank box for the reader to draw the tree diagram of the composition.     Blank box in three rows, for the three partial derivatives read off the tree and for each side of the identity.      "
},
{
  "id": "ex-skel-cr-xy-circle",
  "level": "2",
  "url": "subsec-skel-cr-applications.html#ex-skel-cr-xy-circle",
  "type": "Example",
  "number": "4.4.15",
  "title": "Differentiating Along a Circle.",
  "body": " Differentiating Along a Circle   Consider the function , where and . Evaluate .   Solution. (Do it twice. First with : the two partials of are easy, and a double-angle identity tidies the result. Then again by substituting and into first and differentiating the one-variable function that results. The two answers must agree; say what the second method shows about when the chain rule is worth using at all.)     Blank box in three rows, for the chain rule computation, for the same derivative found by substituting first, and for a comment on when each method is preferable.    Geometrically, the constraint , confines the point to the unit circle , so the composition traces a curve on the saddle , as shown in . The derivative is the rate at which the height of that curve changes; check the sign of your answer against the picture at .   The curve traced on the surface as runs around the unit circle . Marked are the points at , , and .    A saddle shaped surface, the graph of z equals x y, shaded blue where it dips below the x y plane and gold where it rises above it. A closed green curve is drawn on the surface, lying above the unit circle in the x y plane, which is drawn in dark purple. Three points on the curve are marked in magenta, red and black, corresponding to t equals zero, t equals pi over four, and t equals pi over two. A legend above the axes names the surface, the circle, the curve and the three marked points.       sets that picture moving. Send the point round the circle with the slider, or jump straight to , and ; the readout carries both the height and the rate . Check the value you computed against the reading at , and note how many times the curve climbs and falls in one trip round the circle your formula for should predict that.     , set moving. Send the point round the circle with the slider, or jump to , and : the legend gives the height of the curve and the rate at which that height is changing, which is the number the chain rule computes.      "
},
{
  "id": "ex-skel-cr-second",
  "level": "2",
  "url": "subsec-skel-cr-applications.html#ex-skel-cr-second",
  "type": "Example",
  "number": "4.4.18",
  "title": "A Second Application of the Chain Rule.",
  "body": " A Second Application of the Chain Rule   Consider the function , where and . Evaluate .   Solution. (Same routine as before, but here substituting first would be messy, so use . Compute the two partials and the two ordinary derivatives separately before combining, and substitute only at the very end.)     Blank box in three rows, for the four ingredient derivatives, for the assembled derivative, and for its value at t equals pi.     "
},
{
  "id": "ex-skel-cr-ant",
  "level": "2",
  "url": "subsec-skel-cr-applications.html#ex-skel-cr-ant",
  "type": "Example",
  "number": "4.4.19",
  "title": "The Temperature Experienced by a Moving Ant.",
  "body": " The Temperature Experienced by a Moving Ant   Suppose that the temperature on a metal plate is given by the function with where the temperature is measured in degrees Fahrenheit and and are each measured in feet. Now suppose that an ant is walking on the metal plate in such a way that it walks in a straight line from the point to the point .   Find parametric equations for the ant's coordinates as it walks the line from to .    What can you say about and for every value of ?    Determine the instantaneous rate of change in temperature with respect to that the ant is experiencing at the moment it is halfway from to , using your parametric equations for and . Include units on your answer.      Solution. (For a , parametrize the segment as in ; state the range of and check both endpoints. For b , the answer is a property of straight-line motion say what it is and why. For c , the tree is with in place of ; find the halfway value of first, and do not forget the units, which come from and the unit of .)     Blank box in four rows, for the parametric equations with the range of the parameter, for the observation about the two derivatives, for the rate of change of temperature, and for its value halfway along with units.     "
},
{
  "id": "ex-skel-cr-identity",
  "level": "2",
  "url": "subsec-skel-cr-applications.html#ex-skel-cr-identity",
  "type": "Example",
  "number": "4.4.20",
  "title": "Proving an Identity with the Chain Rule.",
  "body": " Proving an Identity with the Chain Rule   Suppose that , where is a differentiable function. Show that    Solution. (Name the intermediate variables and first, so that , and draw the tree in the box below. Notice that appears under both intermediate variables while and appear under only one each that asymmetry is what makes the identity work. Read the three partial derivatives off your tree, then form each side of the identity and compare.)     Blank box for the reader to draw the tree diagram of the composition.     Blank box in three rows, for the three partial derivatives read off the tree and for each side of the identity.     "
},
{
  "id": "subsec-skel-dirderiv-definition",
  "level": "1",
  "url": "subsec-skel-dirderiv-definition.html",
  "type": "Subsection",
  "number": "4.5.1",
  "title": "The Definition of the Directional Derivative",
  "body": " The Definition of the Directional Derivative   Directional Derivative   The derivative of at in the direction of the unit vector is the number provided the limit exists. It can alternatively be denoted by .    The geometry behind this definition is best seen in a picture. Starting at the point , we move a distance in the direction of the unit vector to reach a second point, and we compare the values of the surface above the two points. Before exploring the figures, write down where that second point is and what the quotient in measures. (The displacement from is , so read its two components off. Then say what the quotient is the slope of, and what it becomes in the limit. Why must be a unit vector for to be the distance actually travelled?)     Blank box in three rows, for the second point of the definition, for what the difference quotient measures, and for why the direction vector must have length one.    The four figures that follow show the construction from complementary angles: the first lets you explore it in space, the second records the displacement in the -plane, the third animates the secant line rotating onto the tangent line, and the fourth reports the difference quotient itself as shrinks, so that the limit can be watched rather than only read.    Interactive view of the definition of the directional derivative. The point moves the distance from along , and the secant slope approaches as .      The two points and used in the definition of the directional derivative. As , the point slides along the direction back toward .            P_0(x_0,y_0)    P(x_0+su_1,\\,y_0+su_2)    s\\hat{u}    su_1\\hat{\\imath}    su_2\\hat{\\jmath}                   Animation of the definition of the directional derivative. The vertical plane through in the direction cuts the surface in a curve, and the point moves on this plane. The secant line through and has slope , and as it rotates onto the tangent line, whose slope is the directional derivative .      The difference quotient for at , as functions of the direction angle and the step .      Example I   Consider the function , the point , and the unit vector . Use the definition of directional derivative to compute .   Solution.      Blank box in two rows, one for the substitution and expansion of the limit and one for the resulting directional derivative.    The computation has a useful geometric picture. Along the ray through in the direction , the values of are a single-variable function . Write it down, and connect it to what you just computed. (Substitute the same two expressions into , but keep as a variable rather than letting it go to zero. Then say which derivative of your answer above is, and check it by differentiating directly.)     Blank box in two rows, one for the single-variable function along the ray and one for its derivative at zero and what that derivative is.      The secant through and on the surface , rotating onto the tangent line at as , with slope .        The Partial Derivatives Are Directional Derivatives    measures the rate of change of in an arbitrary direction . Two directions are already familiar from and . In this activity you will check that the definition reproduces exactly those two derivatives when points along a coordinate axis. Use only ; nothing beyond the definition is needed.     Take , so that and . Substitute these into and simplify. Which single-variable limit is left, and what is its value?     Blank workspace for substituting the first standard unit vector into the definition.        Repeat the computation with , and state the conclusion.     Blank workspace for the same computation with the second standard unit vector.        Test this on the function of . With and , compute straight from the definition, then compute in the usual way and compare. Compare both with the value found in : which direction climbs fastest, and does that match your intuition about the surface?     Blank box in two rows, one for the two computations of the same derivative and one for the comparison with the diagonal direction.        Finally, take . Show that , and say in a sentence why this is what you should expect.     Blank box in two rows, one for the computation with the reversed direction and one for the reason the sign flips.       Every partial derivative is a directional derivative, so nothing already known about and is lost. What the definition adds is the freedom to point anywhere.    "
},
{
  "id": "def-skel-directional-derivative",
  "level": "2",
  "url": "subsec-skel-dirderiv-definition.html#def-skel-directional-derivative",
  "type": "Definition",
  "number": "4.5.1",
  "title": "Directional Derivative.",
  "body": " Directional Derivative   The derivative of at in the direction of the unit vector is the number provided the limit exists. It can alternatively be denoted by .   "
},
{
  "id": "fig-skel-int-dirderiv-setup-3d",
  "level": "2",
  "url": "subsec-skel-dirderiv-definition.html#fig-skel-int-dirderiv-setup-3d",
  "type": "Figure",
  "number": "4.5.2",
  "title": "",
  "body": " Interactive view of the definition of the directional derivative. The point moves the distance from along , and the secant slope approaches as .   "
},
{
  "id": "fig-skel-dirderiv-setup-prefigure",
  "level": "2",
  "url": "subsec-skel-dirderiv-definition.html#fig-skel-dirderiv-setup-prefigure",
  "type": "Figure",
  "number": "4.5.3",
  "title": "",
  "body": " The two points and used in the definition of the directional derivative. As , the point slides along the direction back toward .            P_0(x_0,y_0)    P(x_0+su_1,\\,y_0+su_2)    s\\hat{u}    su_1\\hat{\\imath}    su_2\\hat{\\jmath}                 "
},
{
  "id": "fig-skel-dirderiv-setup-video",
  "level": "2",
  "url": "subsec-skel-dirderiv-definition.html#fig-skel-dirderiv-setup-video",
  "type": "Figure",
  "number": "4.5.4",
  "title": "",
  "body": " Animation of the definition of the directional derivative. The vertical plane through in the direction cuts the surface in a curve, and the point moves on this plane. The secant line through and has slope , and as it rotates onto the tangent line, whose slope is the directional derivative .   "
},
{
  "id": "fig-skel-int-dirderiv-definition",
  "level": "2",
  "url": "subsec-skel-dirderiv-definition.html#fig-skel-int-dirderiv-definition",
  "type": "Figure",
  "number": "4.5.5",
  "title": "",
  "body": " The difference quotient for at , as functions of the direction angle and the step .   "
},
{
  "id": "ex-skel-dirderiv-definition",
  "level": "2",
  "url": "subsec-skel-dirderiv-definition.html#ex-skel-dirderiv-definition",
  "type": "Example",
  "number": "4.5.6",
  "title": "Example I.",
  "body": " Example I   Consider the function , the point , and the unit vector . Use the definition of directional derivative to compute .   Solution.      Blank box in two rows, one for the substitution and expansion of the limit and one for the resulting directional derivative.    The computation has a useful geometric picture. Along the ray through in the direction , the values of are a single-variable function . Write it down, and connect it to what you just computed. (Substitute the same two expressions into , but keep as a variable rather than letting it go to zero. Then say which derivative of your answer above is, and check it by differentiating directly.)     Blank box in two rows, one for the single-variable function along the ray and one for its derivative at zero and what that derivative is.      The secant through and on the surface , rotating onto the tangent line at as , with slope .      "
},
{
  "id": "activity-skel-dirderiv-partials",
  "level": "2",
  "url": "subsec-skel-dirderiv-definition.html#activity-skel-dirderiv-partials",
  "type": "Activity",
  "number": "4.5.1.1",
  "title": "The Partial Derivatives Are Directional Derivatives.",
  "body": " The Partial Derivatives Are Directional Derivatives    measures the rate of change of in an arbitrary direction . Two directions are already familiar from and . In this activity you will check that the definition reproduces exactly those two derivatives when points along a coordinate axis. Use only ; nothing beyond the definition is needed.     Take , so that and . Substitute these into and simplify. Which single-variable limit is left, and what is its value?     Blank workspace for substituting the first standard unit vector into the definition.        Repeat the computation with , and state the conclusion.     Blank workspace for the same computation with the second standard unit vector.        Test this on the function of . With and , compute straight from the definition, then compute in the usual way and compare. Compare both with the value found in : which direction climbs fastest, and does that match your intuition about the surface?     Blank box in two rows, one for the two computations of the same derivative and one for the comparison with the diagonal direction.        Finally, take . Show that , and say in a sentence why this is what you should expect.     Blank box in two rows, one for the computation with the reversed direction and one for the reason the sign flips.       Every partial derivative is a directional derivative, so nothing already known about and is lost. What the definition adds is the freedom to point anywhere.   "
},
{
  "id": "subsec-skel-gradient-vector",
  "level": "1",
  "url": "subsec-skel-gradient-vector.html",
  "type": "Subsection",
  "number": "4.5.2",
  "title": "The Gradient Vector",
  "body": " The Gradient Vector  Evaluating that limit every time would be painful, and the chain rule removes the need to. Note first that the line through in the direction can be written as   Use that, together with the chain rule, to find a formula for the directional derivative. (This is with in place of , and the dependency diagram is . Differentiate to get the two easy factors, and then recognize the result as a dot product  that last step is the whole point, so write the two vectors out separately.)     Blank box in three rows, for the two derivatives along the line, for the chain rule expression, and for the same expression written as a dot product.     Gradient Vector   The gradient vector of the function at is the vector   The gradient vector and the directional derivative of at in the direction are related via the following dot product:      The chain rule dependency diagram: multiplying down each branch and adding the two products gives .       z=f(x,y)    x    y    s        \\dfrac{\\partial f}{\\partial x}    \\dfrac{\\partial f}{\\partial y}    \\dfrac{dx}{ds}    \\dfrac{dy}{ds}                   The Gradient is Perpendicular to the Level Curves   Let be a differentiable function, and let be the level curve for a constant . At every point of where , the gradient vector is perpendicular to the level curve .    Prove it. (Parametrize as . The one fact you have is that is constant along ; differentiate that statement with respect to and see what the right-hand side becomes. Then recognize the left-hand side as a dot product of two vectors you can name, and say what a vanishing dot product means. Finish by explaining why the velocity vector is tangent to , and where the hypothesis is needed.)     Blank box in four rows, for the constancy of the function along the level curve, for differentiating it, for recognizing the dot product, and for the conclusion.     The gradient meets the level curve at a right angle: it is perpendicular to the velocity vector , which is tangent to .     ce(t) = (2.4*cos(t), 1.6*sin(t))  ci(t) = (1.63*cos(t), 1.09*sin(t))  co(t) = (3.12*cos(t), 2.08*sin(t))           P    \\nabla f    \\mathbf v(t)    C\\colon f=c    f=c+\\Delta c    f=c-\\Delta c                 Checking that the Gradient Meets Level Curves at Right Angles    claims that is perpendicular to the level curve through a point. This activity asks you to verify that claim by hand at one point, and then to test it at many points using the interactive figure that follows.     Let . Find the level curve of through , and give a vector tangent to that curve at .     Blank box in two rows, one for the level curve through the point and one for a tangent vector to it.        Compute and then the dot product of that gradient with your tangent vector. What does the result say?     Blank box in two rows, one for the gradient and the dot product and one for the conclusion.        Repeat the argument at an arbitrary point to show the right angle is not a coincidence of the point .     Blank workspace for repeating the orthogonality check at a general point.        Now drag the red point in to several locations, including points on the axes and points far from the origin. Confirm that the gradient arrow always meets the level curve at a right angle, and describe how the length of the arrow changes as the point moves away from the origin. Can you place the point where the gradient vanishes?    The gradient of at a movable point, shown with the level curve through that point, illustrating that is perpendicular to the level curves.        Blank box in two rows, one for how the gradient's length varies with position and one for the point at which it vanishes.        Example II   Consider the function , the point , and the unit vector . Evaluate the directional derivative and interpret your result.   Solution.      Blank box in three rows, for the gradient and its value at the point, for the directional derivative, and for the geometric interpretation.     The surface cut by the vertical plane , which contains the direction . The intersection is a parabola, and the directional derivative is the slope of its tangent line at the point . The level curve through , the circle , is drawn on the surface at height , with its dashed projection in the -plane.   A paraboloid cut by a vertical plane, with the trace parabola and its tangent line at the point one comma one comma three.   The surface , an upward-opening paraboloid, drawn as a translucent blue surface. A translucent yellow vertical plane passes through the surface above the line in the -plane, where the unit vector is drawn as a blue arrow starting at . The plane meets the surface in a parabola, drawn in solid vermillion, and a green tangent line touches this parabola at the marked point . The slope of this tangent line, measured within the vertical plane, is the directional derivative . A reddish-purple circle on the surface at height marks the level curve , and its dashed projection in the -plane is the circle through the point .        The same slice, animated: the tangent to the sliced surface at tipping from steepest ascent through level to steepest descent as the direction turns around .       "
},
{
  "id": "def-skel-gradient-vector",
  "level": "2",
  "url": "subsec-skel-gradient-vector.html#def-skel-gradient-vector",
  "type": "Definition",
  "number": "4.5.8",
  "title": "Gradient Vector.",
  "body": " Gradient Vector   The gradient vector of the function at is the vector   The gradient vector and the directional derivative of at in the direction are related via the following dot product:    "
},
{
  "id": "fig-skel-chain-rule-tree-prefigure",
  "level": "2",
  "url": "subsec-skel-gradient-vector.html#fig-skel-chain-rule-tree-prefigure",
  "type": "Figure",
  "number": "4.5.9",
  "title": "",
  "body": " The chain rule dependency diagram: multiplying down each branch and adding the two products gives .       z=f(x,y)    x    y    s        \\dfrac{\\partial f}{\\partial x}    \\dfrac{\\partial f}{\\partial y}    \\dfrac{dx}{ds}    \\dfrac{dy}{ds}                 "
},
{
  "id": "thm-skel-gradient-perp-level-curve",
  "level": "2",
  "url": "subsec-skel-gradient-vector.html#thm-skel-gradient-perp-level-curve",
  "type": "Theorem",
  "number": "4.5.10",
  "title": "The Gradient is Perpendicular to the Level Curves.",
  "body": " The Gradient is Perpendicular to the Level Curves   Let be a differentiable function, and let be the level curve for a constant . At every point of where , the gradient vector is perpendicular to the level curve .   "
},
{
  "id": "fig-skel-gradient-perp-prefigure",
  "level": "2",
  "url": "subsec-skel-gradient-vector.html#fig-skel-gradient-perp-prefigure",
  "type": "Figure",
  "number": "4.5.11",
  "title": "",
  "body": " The gradient meets the level curve at a right angle: it is perpendicular to the velocity vector , which is tangent to .     ce(t) = (2.4*cos(t), 1.6*sin(t))  ci(t) = (1.63*cos(t), 1.09*sin(t))  co(t) = (3.12*cos(t), 2.08*sin(t))           P    \\nabla f    \\mathbf v(t)    C\\colon f=c    f=c+\\Delta c    f=c-\\Delta c               "
},
{
  "id": "activity-skel-gradient-perp-check",
  "level": "2",
  "url": "subsec-skel-gradient-vector.html#activity-skel-gradient-perp-check",
  "type": "Activity",
  "number": "4.5.2.1",
  "title": "Checking that the Gradient Meets Level Curves at Right Angles.",
  "body": " Checking that the Gradient Meets Level Curves at Right Angles    claims that is perpendicular to the level curve through a point. This activity asks you to verify that claim by hand at one point, and then to test it at many points using the interactive figure that follows.     Let . Find the level curve of through , and give a vector tangent to that curve at .     Blank box in two rows, one for the level curve through the point and one for a tangent vector to it.        Compute and then the dot product of that gradient with your tangent vector. What does the result say?     Blank box in two rows, one for the gradient and the dot product and one for the conclusion.        Repeat the argument at an arbitrary point to show the right angle is not a coincidence of the point .     Blank workspace for repeating the orthogonality check at a general point.        Now drag the red point in to several locations, including points on the axes and points far from the origin. Confirm that the gradient arrow always meets the level curve at a right angle, and describe how the length of the arrow changes as the point moves away from the origin. Can you place the point where the gradient vanishes?    The gradient of at a movable point, shown with the level curve through that point, illustrating that is perpendicular to the level curves.        Blank box in two rows, one for how the gradient's length varies with position and one for the point at which it vanishes.      "
},
{
  "id": "ex-skel-dirderiv-gradient",
  "level": "2",
  "url": "subsec-skel-gradient-vector.html#ex-skel-dirderiv-gradient",
  "type": "Example",
  "number": "4.5.13",
  "title": "Example II.",
  "body": " Example II   Consider the function , the point , and the unit vector . Evaluate the directional derivative and interpret your result.   Solution.      Blank box in three rows, for the gradient and its value at the point, for the directional derivative, and for the geometric interpretation.     The surface cut by the vertical plane , which contains the direction . The intersection is a parabola, and the directional derivative is the slope of its tangent line at the point . The level curve through , the circle , is drawn on the surface at height , with its dashed projection in the -plane.   A paraboloid cut by a vertical plane, with the trace parabola and its tangent line at the point one comma one comma three.   The surface , an upward-opening paraboloid, drawn as a translucent blue surface. A translucent yellow vertical plane passes through the surface above the line in the -plane, where the unit vector is drawn as a blue arrow starting at . The plane meets the surface in a parabola, drawn in solid vermillion, and a green tangent line touches this parabola at the marked point . The slope of this tangent line, measured within the vertical plane, is the directional derivative . A reddish-purple circle on the surface at height marks the level curve , and its dashed projection in the -plane is the circle through the point .        The same slice, animated: the tangent to the sliced surface at tipping from steepest ascent through level to steepest descent as the direction turns around .      "
},
{
  "id": "subsec-skel-dirderiv-properties",
  "level": "1",
  "url": "subsec-skel-dirderiv-properties.html",
  "type": "Subsection",
  "number": "4.5.3",
  "title": "Directions of Fastest Increase, Fastest Decrease, and No Change",
  "body": " Directions of Fastest Increase, Fastest Decrease, and No Change  Rewrite the directional derivative so that the direction enters through a single angle. (Start from and expand the dot product geometrically, as in , with the angle between and . One factor then drops out; say which and why.)     Blank workspace for rewriting the directional derivative in terms of the angle between the gradient and the direction.     The Directional Derivative and the Angle      Only the factor depends on the direction, and it runs over as turns through the circle of directions at . Its three extreme values single out three directions, drawn in . Fill them in.     Blank box in three rows, one for each extreme value of the cosine, giving the corresponding direction and the value of the directional derivative.     Directions around : increases fastest along , decreases fastest along , and does not change in the two directions orthogonal to .            P_0    \\nabla f    \\hat{u}    D_{\\hat{u}}f=0    D_{\\hat{u}}f=0    D_{\\hat{u}} f = \\|\\nabla f\\|\\cos\\theta                  Verifying the Three Special Directions   The three cases above are all consequences of the single formula . In this activity you will derive them yourself and then check your answers against , where can be dragged around the circle of directions.     Beginning with , explain why the dot product can be rewritten as . What would go wrong if were not a unit vector?     Blank box in two rows, one for the rewriting of the dot product and one for what fails without a unit vector.        Treat as fixed and let run over . What are the largest and smallest values of , and at which angles do they occur? For which angles is ?     Blank box in two rows, one for the extreme values with their angles and one for the angles at which the directional derivative vanishes.        Now take at , the function of . Compute and at , write as a function of , and give the three special unit vectors explicitly.     Blank box in three rows, for the gradient and its length, for the directional derivative as a function of the angle, and for the three special unit vectors.        Check your work against the figure below. Drag around the circle and confirm that the meter agrees with your formula at several angles. Then use the three buttons and compare the readings with your answers to the previous task. As you drag, at what angle does the reading change most quickly, and at what angle is it momentarily stationary?    The directional derivative as the unit vector rotates around .        Blank box in two rows, one for the angle at which the reading changes fastest and one for the angle at which it is stationary, with an interpretation.        Example III   Consider the function . Find the directions in which, at the point ,      increases most rapidly,     decreases most rapidly,    there is no change in .      Solution.      Blank box in four rows, for the gradient at the point and for each of the three parts of the question.     Coordinate grid from negative one half to two and a quarter in both directions with the point P nought marked at one comma one, for drawing the level curve and the four special directions.      The same three directions, animated: sweeping between and as turns around .       The same 3D view, animated: the tangent to the sliced surface at tipping from steepest ascent through level to steepest descent as turns.       "
},
{
  "id": "fig-skel-dirderiv-angle-prefigure",
  "level": "2",
  "url": "subsec-skel-dirderiv-properties.html#fig-skel-dirderiv-angle-prefigure",
  "type": "Figure",
  "number": "4.5.16",
  "title": "",
  "body": " Directions around : increases fastest along , decreases fastest along , and does not change in the two directions orthogonal to .            P_0    \\nabla f    \\hat{u}    D_{\\hat{u}}f=0    D_{\\hat{u}}f=0    D_{\\hat{u}} f = \\|\\nabla f\\|\\cos\\theta                "
},
{
  "id": "activity-skel-verify-cos-theta",
  "level": "2",
  "url": "subsec-skel-dirderiv-properties.html#activity-skel-verify-cos-theta",
  "type": "Activity",
  "number": "4.5.3.1",
  "title": "Verifying the Three Special Directions.",
  "body": " Verifying the Three Special Directions   The three cases above are all consequences of the single formula . In this activity you will derive them yourself and then check your answers against , where can be dragged around the circle of directions.     Beginning with , explain why the dot product can be rewritten as . What would go wrong if were not a unit vector?     Blank box in two rows, one for the rewriting of the dot product and one for what fails without a unit vector.        Treat as fixed and let run over . What are the largest and smallest values of , and at which angles do they occur? For which angles is ?     Blank box in two rows, one for the extreme values with their angles and one for the angles at which the directional derivative vanishes.        Now take at , the function of . Compute and at , write as a function of , and give the three special unit vectors explicitly.     Blank box in three rows, for the gradient and its length, for the directional derivative as a function of the angle, and for the three special unit vectors.        Check your work against the figure below. Drag around the circle and confirm that the meter agrees with your formula at several angles. Then use the three buttons and compare the readings with your answers to the previous task. As you drag, at what angle does the reading change most quickly, and at what angle is it momentarily stationary?    The directional derivative as the unit vector rotates around .        Blank box in two rows, one for the angle at which the reading changes fastest and one for the angle at which it is stationary, with an interpretation.      "
},
{
  "id": "ex-skel-gradient-directions",
  "level": "2",
  "url": "subsec-skel-dirderiv-properties.html#ex-skel-gradient-directions",
  "type": "Example",
  "number": "4.5.18",
  "title": "Example III.",
  "body": " Example III   Consider the function . Find the directions in which, at the point ,      increases most rapidly,     decreases most rapidly,    there is no change in .      Solution.      Blank box in four rows, for the gradient at the point and for each of the three parts of the question.     Coordinate grid from negative one half to two and a quarter in both directions with the point P nought marked at one comma one, for drawing the level curve and the four special directions.      The same three directions, animated: sweeping between and as turns around .       The same 3D view, animated: the tangent to the sliced surface at tipping from steepest ascent through level to steepest descent as turns.      "
},
{
  "id": "subsec-skel-gradient-summary",
  "level": "1",
  "url": "subsec-skel-gradient-summary.html",
  "type": "Subsection",
  "number": "4.5.4",
  "title": "Summary",
  "body": " Summary  We collect here the main ideas of this section.   A directional derivative viewed together in the plane and in space: the unit vector at in the -plane selects a slice of the surface , and is the slope of the resulting tangent line to that slice.        The directional derivative.  defines as the limit in ; it measures the rate of change of at in the direction of a unit vector . It is computed directly from this limit in .     The gradient vector. Using the chain rule we obtain , which gives the shortcut in . This is applied in .     Fastest increase, fastest decrease, and no change. Writing in shows that increases most rapidly in the direction of , decreases most rapidly in the direction of , and does not change in the directions orthogonal to . These directions are found in .     The gradient is perpendicular to the level curves.  proves that is perpendicular to the level curve through each point. Equivalently, the directions of no change are tangent to the level curve, while the directions of most rapid increase and decrease are perpendicular to it.     "
},
{
  "id": "video-skel-dirderiv-2d-3d",
  "level": "2",
  "url": "subsec-skel-gradient-summary.html#video-skel-dirderiv-2d-3d",
  "type": "Figure",
  "number": "4.5.21",
  "title": "",
  "body": " A directional derivative viewed together in the plane and in space: the unit vector at in the -plane selects a slice of the surface , and is the slope of the resulting tangent line to that slice.   "
},
{
  "id": "subsec-skel-fmv-scalar-fields",
  "level": "1",
  "url": "subsec-skel-fmv-scalar-fields.html",
  "type": "Subsection",
  "number": "4.5.5",
  "title": "*Scalar Fields, Potentials, and the Direction Nature Chooses",
  "body": " *Scalar Fields, Potentials, and the Direction Nature Chooses   Starred section. This one is for the interested reader. It will not be examined.  A scalar field is a rule that assigns a single number to every point of a region: the temperature in a city, the pressure over an ocean, the elevation on a hillside, the concentration of a pollutant in a corridor. A scalar field carries no direction of its own. It is only a number at each location.  Physics, by contrast, is full of quantities that point somewhere: heat flows, forces push, wind blows. These are vector fields . The gradient is what ties them back to scalar fields at least for the conservative fields taken up in MATH 14 at SCU, where the whole vector field is recovered from a single scalar potential by differentiation. Because such fields are so common in nature, the pattern in the table below appears again and again across physics.  When a scalar field governs a physical force or flux, we call the field a potential , and the associated vector quantity is, up to a constant, the negative gradient of that potential.    Setting  Scalar field  Vector quantity  Level curves are    Heat conduction  temperature  heat flux (Fourier's law)  isotherms    Electrostatics  potential  electric field  equipotentials    Mechanics  potential energy  conservative force  contours of constant energy    Meteorology  pressure  pressure-gradient force per unit volume  isobars    The minus sign in each of these laws encodes one physical fact: nature moves downhill . Heat drains from hot to cold, charges move toward low electric potential, a ball rolls toward low gravitational potential energy, air accelerates toward low pressure. So the direction the physics actually selects is the direction of most rapid decrease , which is exactly the case of .  Three consequences carry over unchanged from , and they are worth restating in physical language.      : fastest increase, at the rate . This is the direction heat comes from .     : fastest decrease, at the rate . This is the direction the flux, the force, or the wind actually points.     : no change at all. These directions trace the level curves of the field isotherms, equipotentials, isobars, the contour lines on a topographic map. Since is orthogonal to the level curve through a point, the flux, the force, or the wind always crosses the contours at right angles .      Two Runners in a City Heat Island   On a still summer afternoon the pavement downtown is far hotter than the outlying neighborhoods. Model the surface air temperature, in degrees Fahrenheit, by where and are measured in miles east and north of downtown. The core reaches F, and the outskirts settle near F. Two runners meet at the point .     The first runner is overheating and wants cooler air as quickly as possible. Which direction should she take, and how fast does the temperature fall along it?    The second runner has settled into the temperature at and wants a route on which it never changes at all. What path should she run?      Solution.      Blank box in four rows, for the gradient of the temperature field, for the coolest heading and its rate, for the two directions of no change, and for the closed route that keeps the temperature fixed.    In the animation below, switch between the two runners and check your answers: on the loop the thermometer should hold steady while the gradient arrow stays perpendicular to her heading, and on the escape route the same reading should fall steadily, the path cutting across every isotherm at a right angle.    Two routes from in the field . The highlighted ellipse is the level curve , on which .       "
},
{
  "id": "subsec-skel-fmv-scalar-fields-3",
  "level": "2",
  "url": "subsec-skel-fmv-scalar-fields.html#subsec-skel-fmv-scalar-fields-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "scalar field "
},
{
  "id": "subsec-skel-fmv-scalar-fields-4",
  "level": "2",
  "url": "subsec-skel-fmv-scalar-fields.html#subsec-skel-fmv-scalar-fields-4",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "vector fields conservative "
},
{
  "id": "subsec-skel-fmv-scalar-fields-5",
  "level": "2",
  "url": "subsec-skel-fmv-scalar-fields.html#subsec-skel-fmv-scalar-fields-5",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "potential "
},
{
  "id": "ex-skel-two-runners",
  "level": "2",
  "url": "subsec-skel-fmv-scalar-fields.html#ex-skel-two-runners",
  "type": "Example",
  "number": "4.5.22",
  "title": "Two Runners in a City Heat Island.",
  "body": " Two Runners in a City Heat Island   On a still summer afternoon the pavement downtown is far hotter than the outlying neighborhoods. Model the surface air temperature, in degrees Fahrenheit, by where and are measured in miles east and north of downtown. The core reaches F, and the outskirts settle near F. Two runners meet at the point .     The first runner is overheating and wants cooler air as quickly as possible. Which direction should she take, and how fast does the temperature fall along it?    The second runner has settled into the temperature at and wants a route on which it never changes at all. What path should she run?      Solution.      Blank box in four rows, for the gradient of the temperature field, for the coolest heading and its rate, for the two directions of no change, and for the closed route that keeps the temperature fixed.    In the animation below, switch between the two runners and check your answers: on the loop the thermometer should hold steady while the gradient arrow stays perpendicular to her heading, and on the escape route the same reading should fall steadily, the path cutting across every isotherm at a right angle.    Two routes from in the field . The highlighted ellipse is the level curve , on which .      "
},
{
  "id": "subsec-skel-dirderiv-video-summary",
  "level": "1",
  "url": "subsec-skel-dirderiv-video-summary.html",
  "type": "Subsection",
  "number": "4.5.6",
  "title": "Video Summary",
  "body": " Video Summary  The three videos below recap this section: the first goes from the definition of the directional derivative to the gradient vector, the second shows that the partial derivatives are the directional derivatives in the directions and , and the third uses the gradient to find the directions in which the rate of change is largest, smallest, and zero.   The directional derivative: its definition, its meaning as the slope of a tangent line, and the formula from the chain rule.    What the first video explains:    The definition. Starting at , move a distance along the unit vector to the point . The directional derivative is the limit, as , of the change in from to divided by the distance .     What it measures. The vertical plane through along cuts the surface in a curve. The difference quotient is the slope (rise over run) of the secant line through and ; as the secant line turns onto the tangent line, so is the slope of the tangent line, the rate of change of at in the direction .     The line through and . As changes, runs along the line , , with giving . On this line depends on alone, and its derivative at is the limit in the definition.     The chain rule. With the dependency diagram and , , the chain rule gives one dot product with the gradient vector, and no limit to compute.      The partial derivatives are directional derivatives: taking in the definition gives , and taking gives .    What the second video explains:    One definition, two pictures. The limit definition of is shown for a general unit vector , in the -plane and on the surface , both driven by the direction of and the distance from to .     The direction . When turns onto , and , so : only changes, is held at , and the vertical plane is . The limit that is left is the one that defines the partial derivative, so , and as the secant turns onto the tangent line of the curve cut by that plane.     The direction . When turns onto , and , so , the plane is , and .     Both at once. The two curves and their tangent lines, of slopes and , are shown together on the surface: the partial derivatives are the directional derivatives in the two coordinate directions.      In which directions is the rate of change maximum, minimum, and zero? The answer , shown for at .    What the third video explains:    A reminder of what the number means. On at , the unit vector turns once around ; each direction cuts its own slice of the surface and has its own tangent line, whose slope is .     The question. For which directions is this rate of change maximum, minimum, and zero? The hint is to combine with the definition of the dot product.     The answer. Since , , where is the angle between and ; as turns, only changes.     The example. For at , and . The flat picture and the 3D graph turn together and stop at (maximum, ), (zero), (minimum, ), and on the other side (zero again).     The summary. The maximum value is , in the direction ; the minimum value is , in the direction ; and the rate of change is zero in two directions. The video ends with a question for you: what are these two directions?     "
},
{
  "id": "fig-skel-dirderiv-video-definition-chain-rule",
  "level": "2",
  "url": "subsec-skel-dirderiv-video-summary.html#fig-skel-dirderiv-video-definition-chain-rule",
  "type": "Figure",
  "number": "4.5.24",
  "title": "",
  "body": " The directional derivative: its definition, its meaning as the slope of a tangent line, and the formula from the chain rule.   "
},
{
  "id": "fig-skel-dirderiv-video-partials",
  "level": "2",
  "url": "subsec-skel-dirderiv-video-summary.html#fig-skel-dirderiv-video-partials",
  "type": "Figure",
  "number": "4.5.25",
  "title": "",
  "body": " The partial derivatives are directional derivatives: taking in the definition gives , and taking gives .   "
},
{
  "id": "fig-skel-dirderiv-video-max-min-zero",
  "level": "2",
  "url": "subsec-skel-dirderiv-video-summary.html#fig-skel-dirderiv-video-max-min-zero",
  "type": "Figure",
  "number": "4.5.26",
  "title": "",
  "body": " In which directions is the rate of change maximum, minimum, and zero? The answer , shown for at .   "
},
{
  "id": "subsec-skel-tp-equation",
  "level": "1",
  "url": "subsec-skel-tp-equation.html",
  "type": "Subsection",
  "number": "4.6.1",
  "title": "Equation of the Tangent Plane",
  "body": " Equation of the Tangent Plane  We now derive the equation of the tangent plane to the surface at , where .     Blank workspace for the derivation, with a last row for the equation of the tangent plane.     The Tangent Plane  The equation of the tangent plane to the surface  at is    The three figures below go with the derivation: and show its two steps, and shows the two tangent lines inside the planes and , together with the plane that contains both of them.   The two tangent lines at , each with a direction vector: on the tangent line in the plane and on the tangent line in the plane . The dashed legs show the run and the rise of each vector.   A grey surface with two curves through a magenta point P 0, the tangent line to each curve, and an arrow along each tangent line.  A patch of a surface around the point P 0. The green curve cut by the plane y equals y 0 and the amber curve cut by the plane x equals x 0 cross at P 0. The teal tangent line to the green curve carries the teal arrow v 1 from P 0, and the dark purple tangent line to the amber curve carries the dark purple arrow v 2 from P 0. Dashed legs show each arrow as a run parallel to an axis, the x axis for v 1 and the y axis for v 2, followed by a vertical rise.      The tangent plane at contains and , and with them the parallelogram they span. The cross product is perpendicular to both vectors, and points the opposite way.   The surface with its pink tangent plane at P 0, the arrows v 1 and v 2 in the plane, and two opposite arrows perpendicular to the plane.  The same patch of the surface and the same point P 0 as in the previous figure, now with the pink tangent plane touching the surface at P 0. The teal arrow v 1 and the dark purple arrow v 2 start at P 0 and lie in the plane, and the parallelogram they span is shaded darker. A black arrow, the cross product v 1 cross v 2, points up from P 0 at a right angle to the plane, with small right-angle marks against v 1 and v 2. A grey arrow, v 2 cross v 1, points from P 0 in the opposite direction, below the plane.      The two vertical planes and cut the surface along the green and amber curves of and , whose tangent lines at have slopes and . The tangent plane at contains both tangent lines.    A grey dome-shaped surface, the graph of z equals f of x y, with the pink tangent plane touching it at the magenta point P 0. The green curve cut by the plane y equals y 0 and the amber curve cut by the plane x equals x 0 run across the surface through P 0, drawn in the same colors as the two partial derivative figures. The blue tangent line to the green curve at P 0 and the dark red tangent line to the amber curve at P 0 lie inside the tangent plane, and a black arrow, the normal vector n, points away from the plane at P 0, perpendicular to both tangent lines. A legend above the picture names each of these seven elements.      A normal vector to the tangent plane can also be written as a gradient.     Blank workspace, with a last row for the normal vector to the tangent plane.     The Normal Vector  The normal vector to the tangent plane of at is Equivalently, , where and are the direction vectors of the two tangent lines.    rebuilds the picture above one layer at a time, in the order of the derivation: the two slices, each with its tangent line and its direction vector, then the cross product of the two direction vectors, and finally the tangent plane that this normal vector determines.    The construction of , one layer at a time. The plane cuts the surface along the green curve of , whose tangent line at has slope ; the plane cuts it along the amber curve of , whose tangent line has slope . The cross product of their direction vectors and is perpendicular to both, and the tangent plane is the plane through with this normal vector. Swapping the order of the cross product gives .      Everything in can also be explored interactively in the Tangent Plane Explorer , which opens in a new tab. It builds the picture up one layer at a time the surface, the point , the two cutting planes and the curves they cut, the two tangent lines, the tangent plane, and finally  for any of several surfaces. Drag around and rotate the figure to see for yourself that the tangent plane always contains both tangent lines and that always stands at a right angle to it.  Finally, write the parametric equations of the line normal to the surface at .     Blank box for the parametric equations of the normal line to the surface at P nought.     The Normal Line  The parametric equations of the normal line to the surface  at are    "
},
{
  "id": "skel-summary-tp-tangent-plane-2",
  "level": "2",
  "url": "subsec-skel-tp-equation.html#skel-summary-tp-tangent-plane-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "tangent plane to the surface "
},
{
  "id": "fig-skel-tp-direction-vectors",
  "level": "2",
  "url": "subsec-skel-tp-equation.html#fig-skel-tp-direction-vectors",
  "type": "Figure",
  "number": "4.6.1",
  "title": "",
  "body": " The two tangent lines at , each with a direction vector: on the tangent line in the plane and on the tangent line in the plane . The dashed legs show the run and the rise of each vector.   A grey surface with two curves through a magenta point P 0, the tangent line to each curve, and an arrow along each tangent line.  A patch of a surface around the point P 0. The green curve cut by the plane y equals y 0 and the amber curve cut by the plane x equals x 0 cross at P 0. The teal tangent line to the green curve carries the teal arrow v 1 from P 0, and the dark purple tangent line to the amber curve carries the dark purple arrow v 2 from P 0. Dashed legs show each arrow as a run parallel to an axis, the x axis for v 1 and the y axis for v 2, followed by a vertical rise.    "
},
{
  "id": "fig-skel-tp-cross-product",
  "level": "2",
  "url": "subsec-skel-tp-equation.html#fig-skel-tp-cross-product",
  "type": "Figure",
  "number": "4.6.2",
  "title": "",
  "body": " The tangent plane at contains and , and with them the parallelogram they span. The cross product is perpendicular to both vectors, and points the opposite way.   The surface with its pink tangent plane at P 0, the arrows v 1 and v 2 in the plane, and two opposite arrows perpendicular to the plane.  The same patch of the surface and the same point P 0 as in the previous figure, now with the pink tangent plane touching the surface at P 0. The teal arrow v 1 and the dark purple arrow v 2 start at P 0 and lie in the plane, and the parallelogram they span is shaded darker. A black arrow, the cross product v 1 cross v 2, points up from P 0 at a right angle to the plane, with small right-angle marks against v 1 and v 2. A grey arrow, v 2 cross v 1, points from P 0 in the opposite direction, below the plane.    "
},
{
  "id": "fig-skel-tp-plane-normal",
  "level": "2",
  "url": "subsec-skel-tp-equation.html#fig-skel-tp-plane-normal",
  "type": "Figure",
  "number": "4.6.3",
  "title": "",
  "body": " The two vertical planes and cut the surface along the green and amber curves of and , whose tangent lines at have slopes and . The tangent plane at contains both tangent lines.    A grey dome-shaped surface, the graph of z equals f of x y, with the pink tangent plane touching it at the magenta point P 0. The green curve cut by the plane y equals y 0 and the amber curve cut by the plane x equals x 0 run across the surface through P 0, drawn in the same colors as the two partial derivative figures. The blue tangent line to the green curve at P 0 and the dark red tangent line to the amber curve at P 0 lie inside the tangent plane, and a black arrow, the normal vector n, points away from the plane at P 0, perpendicular to both tangent lines. A legend above the picture names each of these seven elements.     "
},
{
  "id": "skel-summary-tp-normal-vector-2",
  "level": "2",
  "url": "subsec-skel-tp-equation.html#skel-summary-tp-normal-vector-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "normal vector to the tangent plane "
},
{
  "id": "fig-skel-tp-plane-interactive",
  "level": "2",
  "url": "subsec-skel-tp-equation.html#fig-skel-tp-plane-interactive",
  "type": "Figure",
  "number": "4.6.4",
  "title": "",
  "body": " The construction of , one layer at a time. The plane cuts the surface along the green curve of , whose tangent line at has slope ; the plane cuts it along the amber curve of , whose tangent line has slope . The cross product of their direction vectors and is perpendicular to both, and the tangent plane is the plane through with this normal vector. Swapping the order of the cross product gives .    "
},
{
  "id": "skel-summary-tp-normal-line-2",
  "level": "2",
  "url": "subsec-skel-tp-equation.html#skel-summary-tp-normal-line-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "normal line to the surface "
},
{
  "id": "subsec-skel-tp-example-paraboloid",
  "level": "1",
  "url": "subsec-skel-tp-example-paraboloid.html",
  "type": "Subsection",
  "number": "4.6.2",
  "title": "Tangent Plane and Normal Line to a Surface",
  "body": " Tangent Plane and Normal Line to a Surface  In the first example, we find the normal line and the tangent plane to a paraboloid at a given point.   Tangent Plane and Normal Line to a Paraboloid   Consider the surface and the point .   Find the equation of the normal line to the surface at .    Find the equation of the tangent plane to the surface at .      A.      Blank workspace, with a last row for the parametric equations of the normal line.     B. (Compare both answers with .)     Blank box for the equation of the tangent plane to the paraboloid at P nought.       The graph of , its tangent plane (green), and its normal line (black) at the point . Compare with what you found.   The paraboloid z equals negative x squared minus y squared with its tangent plane and normal line at the point 1, 1, negative 2.   A downward-opening paraboloid drawn as a blue mesh, the graph of z equals negative x squared minus y squared. A green tangent plane patch touches the surface at the red point P 0 with coordinates 1, 1, negative 2, on the side of the dome. A black line passes through P 0 perpendicular to the plane: the normal line to the surface. Labels beside them name the surface, the point P 0, the tangent plane and the normal line.       works through this computation from the start: it builds the gradient , evaluates it at to get the normal vector, and then draws the normal line and the tangent plane on the surface. Note that the video takes the normal vector in the outward direction, , the opposite of the used above; either choice gives the same normal line and the same tangent plane, since the two vectors differ only by the factor .   Computing the normal vector for . The surface, the point , the gradient computation, the normal vector, the normal line, and the tangent plane are built up in turn, followed by a slow rotation of the finished figure.    The next example puts a tangent plane and its normal vector to work on a rooftop.   A Solar Panel on a Domed Roof   The roof of a pavilion is the dome where points east, points north, is the height, and all three are measured in meters. A flat solar panel is fastened to the roof at , so that it lies in the tangent plane there ( ).   Find the equation of the plane of the panel.    In which compass direction does the panel face, and what is its tilt, that is, the angle it makes with the horizontal?      The domed roof and the solar panel, which lies in the tangent plane at .   A dome with a small flat rectangular panel lying against its south side at the point P 0.   A dome drawn as a grey mesh, highest at its center and falling away in every direction. The x axis is labeled east and the y axis north. A small dark blue rectangle, the solar panel, lies flat against the south side of the dome, a little to the east, touching it at the red point P 0.       A.      Blank workspace, with a last row for the equation of the plane of the panel.     B.      Blank workspace, with two last rows: one for the compass direction the panel faces and one for its tilt.    A fixed solar panel in the northern hemisphere collects the most energy over a year when it faces south and its tilt is close to the latitude, and Santa Clara is at latitude north. Is this a good place on the roof for the panel?     Blank box for saying whether this is a good place on the roof for the panel.      "
},
{
  "id": "ex-skel-tp-paraboloid",
  "level": "2",
  "url": "subsec-skel-tp-example-paraboloid.html#ex-skel-tp-paraboloid",
  "type": "Example",
  "number": "4.6.5",
  "title": "Tangent Plane and Normal Line to a Paraboloid.",
  "body": " Tangent Plane and Normal Line to a Paraboloid   Consider the surface and the point .   Find the equation of the normal line to the surface at .    Find the equation of the tangent plane to the surface at .      A.      Blank workspace, with a last row for the parametric equations of the normal line.     B. (Compare both answers with .)     Blank box for the equation of the tangent plane to the paraboloid at P nought.     "
},
{
  "id": "fig-skel-tp-example-paraboloid",
  "level": "2",
  "url": "subsec-skel-tp-example-paraboloid.html#fig-skel-tp-example-paraboloid",
  "type": "Figure",
  "number": "4.6.6",
  "title": "",
  "body": " The graph of , its tangent plane (green), and its normal line (black) at the point . Compare with what you found.   The paraboloid z equals negative x squared minus y squared with its tangent plane and normal line at the point 1, 1, negative 2.   A downward-opening paraboloid drawn as a blue mesh, the graph of z equals negative x squared minus y squared. A green tangent plane patch touches the surface at the red point P 0 with coordinates 1, 1, negative 2, on the side of the dome. A black line passes through P 0 perpendicular to the plane: the normal line to the surface. Labels beside them name the surface, the point P 0, the tangent plane and the normal line.     "
},
{
  "id": "fig-skel-tp-normal-vector-video",
  "level": "2",
  "url": "subsec-skel-tp-example-paraboloid.html#fig-skel-tp-normal-vector-video",
  "type": "Figure",
  "number": "4.6.7",
  "title": "",
  "body": " Computing the normal vector for . The surface, the point , the gradient computation, the normal vector, the normal line, and the tangent plane are built up in turn, followed by a slow rotation of the finished figure.   "
},
{
  "id": "ex-skel-tp-solar-panel",
  "level": "2",
  "url": "subsec-skel-tp-example-paraboloid.html#ex-skel-tp-solar-panel",
  "type": "Example",
  "number": "4.6.8",
  "title": "A Solar Panel on a Domed Roof.",
  "body": " A Solar Panel on a Domed Roof   The roof of a pavilion is the dome where points east, points north, is the height, and all three are measured in meters. A flat solar panel is fastened to the roof at , so that it lies in the tangent plane there ( ).   Find the equation of the plane of the panel.    In which compass direction does the panel face, and what is its tilt, that is, the angle it makes with the horizontal?      The domed roof and the solar panel, which lies in the tangent plane at .   A dome with a small flat rectangular panel lying against its south side at the point P 0.   A dome drawn as a grey mesh, highest at its center and falling away in every direction. The x axis is labeled east and the y axis north. A small dark blue rectangle, the solar panel, lies flat against the south side of the dome, a little to the east, touching it at the red point P 0.       A.      Blank workspace, with a last row for the equation of the plane of the panel.     B.      Blank workspace, with two last rows: one for the compass direction the panel faces and one for its tilt.    A fixed solar panel in the northern hemisphere collects the most energy over a year when it faces south and its tilt is close to the latitude, and Santa Clara is at latitude north. Is this a good place on the roof for the panel?     Blank box for saying whether this is a good place on the roof for the panel.     "
},
{
  "id": "subsec-skel-tp-change",
  "level": "1",
  "url": "subsec-skel-tp-change.html",
  "type": "Subsection",
  "number": "4.6.3",
  "title": "Estimating the Change in a Particular Direction",
  "body": " Estimating the Change in a Particular Direction  Before turning to functions of two variables, it is worth recalling the analogous idea from single-variable calculus. For a differentiable function , moving a small distance away from a point changes the height of the curve by an amount that can be estimated from the slope : the resulting differential is As shows, this differential closely approximates the actual change in the function, , as long as is small.   The tangent line at approximates near . The differential , found by walking along the tangent line, closely approximates the actual change , found by walking along the curve.   The graph of y equals f of x with its tangent line at x, comparing the differential d f with the actual change delta f over a step d x.   The graph of a curve y equals f of x. At a point x on the curve, a right triangle formed by the tangent line has horizontal leg d x and vertical leg d f, equal to f prime of x times d x. A vertical bracket to the left, labeled delta f, marks the actual rise of the curve, f of x plus d x minus f of x, and brackets to the right show the differential d f equals f prime of x times d x above the baseline height f of x. The curve ends slightly above the tangent line at x plus d x.      The same question arises for a function of two variables. The difference is that near a point in the plane there is no longer a single direction to move in moving away from a point requires both a distance and a direction. Consider the function , a point in its domain, and a unit vector . The question is:    How can we estimate the change in ( ) as a result of moving a small distance ( ) away from in the direction ?    Name the point that this move reaches, and write down the change it causes in the value of .     Blank box in two rows, one for the point reached and one for the resulting change in the value of the function.     The Exact Change  Moving away from by the distance in the direction takes us to and causes the change in the value of the function.    Moving away from by the distance in the direction is the displacement in the -plane. It takes us to the point and causes the change in the value of the function, the difference between the heights of the surface above and above .   A surface above the x y plane, with the displacement from P 0 to P in the plane and the change delta f in the height of the surface.   In the x y plane, a black arrow u d s leaves the blue point P 0 with coordinates x 0, y 0 and ends at the red point P with coordinates x 0 plus u 1 d s, y 0 plus u 2 d s. Its component u 1 d s i along the x axis is drawn in orange and its component u 2 d s j along the y axis in green. Above the plane is a grey surface, the graph of z equals f of x y. Dashed vertical segments rise from P 0 and from P to the surface, where a blue point marks the height f of x 0, y 0 and a red point marks the height of f at P; a black curve on the surface joins them. A dashed horizontal segment carries the first height across to the second vertical segment, and a red double arrow between the two heights is labeled delta f.      Computing exactly means evaluating twice. We now derive an estimate of instead.     Blank workspace, with a last row for the estimate of the change.     The Differential  The rate of change of at in the direction is so the change in over a distance is estimated by The quantity is called the differential of .    Estimating the Change in a Given Direction   Consider the function , the point , and the unit vector . Estimate the change in the value of as a result of moving away from in the direction of by units.   Solution. (Compare with .)     Blank workspace, with a last row for the estimated change in f.       The graph of and the vertical plane that contains the direction . Moving from by along moves the input point (light blue), and the value of climbs along the black intersection curve from (green) to the orange point. The blue line is the tangent line to that curve at the green point.   The paraboloid z equals 1 plus x squared plus y squared cut by the vertical plane y equals x, with the points of the example and the tangent line.   An upward-opening gray paraboloid, the graph of z equals 1 plus x squared plus y squared, cut by a green vertical plane through the line y equals x. The plane meets the surface along a black parabola. On the base plane, a black arrow shows the unit vector u leaving the point 1, 1, 0. Four points are marked and labeled: the input point P 0 at 1, 1, 0 in dark red, the moved input point P in light blue just beyond it, the output point at height f of P 0 equals 3 in green on the curve, and the moved output point at height about 3.29 in orange on the curve; a dashed gray segment joins each input point to its output point. A blue line through the green point is the tangent line to the parabola there.       The curve of plotted against the distance travelled along , together with its tangent line at . The window starts at , past the stretch where the two are indistinguishable, so that the gap between them can be seen. At the blue point is the estimate and the orange point the exact value; compare with what you found.   The value of f along u and its tangent line at P 0, zoomed in around s equals 0.1, where a small gap separates them.   A two dimensional graph zoomed into the neighborhood of the moved point. The horizontal axis is the distance s travelled from P 0 in the direction of u, running from 0.05 to 0.15 rather than from 0, so that the two graphs are far enough apart to be told apart; the vertical axis is z, running from about 3.13 to about 3.46. A black curve is the value of f along u, and a blue dashed line is its tangent line at P 0. The line stays just below the curve and the gap between them widens to the right. At s equals d s equals 0.1, dashed guide lines pick out the two heights: the tangent line reaches the blue point, the estimate 3 plus d f, and the curve reaches the orange point, the exact value of f at the moved point. A bracket labels the gap between the two points as delta f minus d f.       makes the same comparison for every direction and every distance .    The differential against the actual change for at . The vertical plane through along cuts the surface in the white curve. Over the distance , the tangent line to that curve (blue) changes its height by , while the surface itself changes its height by (orange); the pink segment between the two is the error .      "
},
{
  "id": "subsec-skel-tp-change-2",
  "level": "2",
  "url": "subsec-skel-tp-change.html#subsec-skel-tp-change-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "differential "
},
{
  "id": "fig-skel-tp-linear-approx-1d",
  "level": "2",
  "url": "subsec-skel-tp-change.html#fig-skel-tp-linear-approx-1d",
  "type": "Figure",
  "number": "4.6.10",
  "title": "",
  "body": " The tangent line at approximates near . The differential , found by walking along the tangent line, closely approximates the actual change , found by walking along the curve.   The graph of y equals f of x with its tangent line at x, comparing the differential d f with the actual change delta f over a step d x.   The graph of a curve y equals f of x. At a point x on the curve, a right triangle formed by the tangent line has horizontal leg d x and vertical leg d f, equal to f prime of x times d x. A vertical bracket to the left, labeled delta f, marks the actual rise of the curve, f of x plus d x minus f of x, and brackets to the right show the differential d f equals f prime of x times d x above the baseline height f of x. The curve ends slightly above the tangent line at x plus d x.     "
},
{
  "id": "fig-skel-tp-change-schematic",
  "level": "2",
  "url": "subsec-skel-tp-change.html#fig-skel-tp-change-schematic",
  "type": "Figure",
  "number": "4.6.11",
  "title": "",
  "body": " Moving away from by the distance in the direction is the displacement in the -plane. It takes us to the point and causes the change in the value of the function, the difference between the heights of the surface above and above .   A surface above the x y plane, with the displacement from P 0 to P in the plane and the change delta f in the height of the surface.   In the x y plane, a black arrow u d s leaves the blue point P 0 with coordinates x 0, y 0 and ends at the red point P with coordinates x 0 plus u 1 d s, y 0 plus u 2 d s. Its component u 1 d s i along the x axis is drawn in orange and its component u 2 d s j along the y axis in green. Above the plane is a grey surface, the graph of z equals f of x y. Dashed vertical segments rise from P 0 and from P to the surface, where a blue point marks the height f of x 0, y 0 and a red point marks the height of f at P; a black curve on the surface joins them. A dashed horizontal segment carries the first height across to the second vertical segment, and a red double arrow between the two heights is labeled delta f.     "
},
{
  "id": "skel-summary-tp-df-2",
  "level": "2",
  "url": "subsec-skel-tp-change.html#skel-summary-tp-df-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "differential "
},
{
  "id": "ex-skel-tp-change",
  "level": "2",
  "url": "subsec-skel-tp-change.html#ex-skel-tp-change",
  "type": "Example",
  "number": "4.6.12",
  "title": "Estimating the Change in a Given Direction.",
  "body": " Estimating the Change in a Given Direction   Consider the function , the point , and the unit vector . Estimate the change in the value of as a result of moving away from in the direction of by units.   Solution. (Compare with .)     Blank workspace, with a last row for the estimated change in f.     "
},
{
  "id": "fig-skel-tp-example-change",
  "level": "2",
  "url": "subsec-skel-tp-change.html#fig-skel-tp-example-change",
  "type": "Figure",
  "number": "4.6.13",
  "title": "",
  "body": " The graph of and the vertical plane that contains the direction . Moving from by along moves the input point (light blue), and the value of climbs along the black intersection curve from (green) to the orange point. The blue line is the tangent line to that curve at the green point.   The paraboloid z equals 1 plus x squared plus y squared cut by the vertical plane y equals x, with the points of the example and the tangent line.   An upward-opening gray paraboloid, the graph of z equals 1 plus x squared plus y squared, cut by a green vertical plane through the line y equals x. The plane meets the surface along a black parabola. On the base plane, a black arrow shows the unit vector u leaving the point 1, 1, 0. Four points are marked and labeled: the input point P 0 at 1, 1, 0 in dark red, the moved input point P in light blue just beyond it, the output point at height f of P 0 equals 3 in green on the curve, and the moved output point at height about 3.29 in orange on the curve; a dashed gray segment joins each input point to its output point. A blue line through the green point is the tangent line to the parabola there.     "
},
{
  "id": "fig-skel-tp-example-change-zoom",
  "level": "2",
  "url": "subsec-skel-tp-change.html#fig-skel-tp-example-change-zoom",
  "type": "Figure",
  "number": "4.6.14",
  "title": "",
  "body": " The curve of plotted against the distance travelled along , together with its tangent line at . The window starts at , past the stretch where the two are indistinguishable, so that the gap between them can be seen. At the blue point is the estimate and the orange point the exact value; compare with what you found.   The value of f along u and its tangent line at P 0, zoomed in around s equals 0.1, where a small gap separates them.   A two dimensional graph zoomed into the neighborhood of the moved point. The horizontal axis is the distance s travelled from P 0 in the direction of u, running from 0.05 to 0.15 rather than from 0, so that the two graphs are far enough apart to be told apart; the vertical axis is z, running from about 3.13 to about 3.46. A black curve is the value of f along u, and a blue dashed line is its tangent line at P 0. The line stays just below the curve and the gap between them widens to the right. At s equals d s equals 0.1, dashed guide lines pick out the two heights: the tangent line reaches the blue point, the estimate 3 plus d f, and the curve reaches the orange point, the exact value of f at the moved point. A bracket labels the gap between the two points as delta f minus d f.     "
},
{
  "id": "fig-skel-tp-change-interactive",
  "level": "2",
  "url": "subsec-skel-tp-change.html#fig-skel-tp-change-interactive",
  "type": "Figure",
  "number": "4.6.15",
  "title": "",
  "body": " The differential against the actual change for at . The vertical plane through along cuts the surface in the white curve. Over the distance , the tangent line to that curve (blue) changes its height by , while the surface itself changes its height by (orange); the pink segment between the two is the error .    "
},
{
  "id": "subsec-skel-tp-linearization",
  "level": "1",
  "url": "subsec-skel-tp-linearization.html",
  "type": "Subsection",
  "number": "4.6.4",
  "title": "Linearizing <span class=\"process-math\">\\(z = f(x,y)\\)<\/span>",
  "body": " Linearizing  Before generalizing to two variables, recall how a differentiable function is approximated near a point by its tangent line. This line passes through with slope , so it is the graph of the linear function As shows, matches both the value and the slope of at , so its graph hugs the curve nearby.   The tangent line approximates near .    The graph of a curve y equals f of x and its tangent line at the point x0. The tangent line passes through the point P0 with coordinates x0, f of x0, matching both the height and the slope of the curve there.     x0 = 2.5  fx(x) = exp(0.35*x)          x  y   y=f(x)     L(x)   x_0  f(x_0)  P_0              The same idea extends to a function of two variables . Near a point on the surface, the tangent plane plays the role that the tangent line played above, and the single slope is replaced by the two partial derivatives and  one for the rate of change in each coordinate direction. The resulting linear approximation is called the linearization of , defined as follows.    The linearization of a differentiable function at a point is the function The linearized function can be used as an approximation for near .    What is the graph of ?     Blank box for what the graph of the linearization is.     Linear Approximation of a Function   Consider the function . Approximate near the point with a linear function .   Solution.      Blank workspace, with a last row for the linearization.       The graph of and its tangent plane at ; compare with what you found. The view is close in on , where the plane hugs the surface, so that approximates ; farther out the surface curves away from the plane. The arrow at is the normal direction to the surface.    A blue mesh surface, the graph of z equals negative 2 x squared minus 2 x y cubed minus 2 x, seen close up around the point P 0. A flat dark red patch of the tangent plane z equals L of x y cuts through the mesh, touching it at the green point P 0: near P 0 the patch and the surface are indistinguishable, while away from P 0 the surface curves down and away from the flat patch. A long black arrow leaves P 0 at right angles to the patch, showing the normal direction to the surface there. A legend below the picture names the surface, the tangent plane, the point P 0, and the normal direction.      Measurements are never exact, and the linearization tells us how much their errors matter. The next example shows how.   How Tall Is the Tree?   To find the height of a tree, you stand meters from it and a phone app measures the angle of elevation of the treetop, . The top of the tree is then above your eye ( ). But the tape measure is only good to meters and the app to . Use the linearization of at to estimate how far off the computed height could be. Which of the two measurements matters more?   Measuring a tree: the distance to the tree and the angle of elevation of its top give the height of the top above eye level.   A right triangle formed by a horizontal line of length d from an observer to a tree, the height h of the treetop above that line, and the line of sight to the treetop at angle theta.   An observer stands on the left and a tall tree on the right. A dashed horizontal line at eye level runs from the observer to the tree and is labeled d. A line of sight rises from the observer's eye to the top of the tree, making the angle theta with the horizontal line. The height of the treetop above the horizontal line is labeled h.             \\theta       h  d                  Solution.      Blank workspace, with three last rows: one for the linearization, one for how far off the computed height could be, and one for the measurement that matters more.      "
},
{
  "id": "fig-skel-tp-linearization-1d",
  "level": "2",
  "url": "subsec-skel-tp-linearization.html#fig-skel-tp-linearization-1d",
  "type": "Figure",
  "number": "4.6.16",
  "title": "",
  "body": " The tangent line approximates near .    The graph of a curve y equals f of x and its tangent line at the point x0. The tangent line passes through the point P0 with coordinates x0, f of x0, matching both the height and the slope of the curve there.     x0 = 2.5  fx(x) = exp(0.35*x)          x  y   y=f(x)     L(x)   x_0  f(x_0)  P_0             "
},
{
  "id": "subsec-skel-tp-linearization-4",
  "level": "2",
  "url": "subsec-skel-tp-linearization.html#subsec-skel-tp-linearization-4",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "tangent plane linearization "
},
{
  "id": "def-skel-tp-linearization",
  "level": "2",
  "url": "subsec-skel-tp-linearization.html#def-skel-tp-linearization",
  "type": "Definition",
  "number": "4.6.17",
  "title": "",
  "body": "  The linearization of a differentiable function at a point is the function The linearized function can be used as an approximation for near .   "
},
{
  "id": "ex-skel-tp-linearization",
  "level": "2",
  "url": "subsec-skel-tp-linearization.html#ex-skel-tp-linearization",
  "type": "Example",
  "number": "4.6.18",
  "title": "Linear Approximation of a Function.",
  "body": " Linear Approximation of a Function   Consider the function . Approximate near the point with a linear function .   Solution.      Blank workspace, with a last row for the linearization.     "
},
{
  "id": "fig-skel-tp-example-linearization",
  "level": "2",
  "url": "subsec-skel-tp-linearization.html#fig-skel-tp-example-linearization",
  "type": "Figure",
  "number": "4.6.19",
  "title": "",
  "body": " The graph of and its tangent plane at ; compare with what you found. The view is close in on , where the plane hugs the surface, so that approximates ; farther out the surface curves away from the plane. The arrow at is the normal direction to the surface.    A blue mesh surface, the graph of z equals negative 2 x squared minus 2 x y cubed minus 2 x, seen close up around the point P 0. A flat dark red patch of the tangent plane z equals L of x y cuts through the mesh, touching it at the green point P 0: near P 0 the patch and the surface are indistinguishable, while away from P 0 the surface curves down and away from the flat patch. A long black arrow leaves P 0 at right angles to the patch, showing the normal direction to the surface there. A legend below the picture names the surface, the tangent plane, the point P 0, and the normal direction.     "
},
{
  "id": "ex-skel-tp-tree-height",
  "level": "2",
  "url": "subsec-skel-tp-linearization.html#ex-skel-tp-tree-height",
  "type": "Example",
  "number": "4.6.20",
  "title": "How Tall Is the Tree?",
  "body": " How Tall Is the Tree?   To find the height of a tree, you stand meters from it and a phone app measures the angle of elevation of the treetop, . The top of the tree is then above your eye ( ). But the tape measure is only good to meters and the app to . Use the linearization of at to estimate how far off the computed height could be. Which of the two measurements matters more?   Measuring a tree: the distance to the tree and the angle of elevation of its top give the height of the top above eye level.   A right triangle formed by a horizontal line of length d from an observer to a tree, the height h of the treetop above that line, and the line of sight to the treetop at angle theta.   An observer stands on the left and a tall tree on the right. A dashed horizontal line at eye level runs from the observer to the tree and is labeled d. A line of sight rises from the observer's eye to the top of the tree, making the angle theta with the horizontal line. The height of the treetop above the horizontal line is labeled h.             \\theta       h  d                  Solution.      Blank workspace, with three last rows: one for the linearization, one for how far off the computed height could be, and one for the measurement that matters more.     "
},
{
  "id": "subsec-skel-tp-video-summary",
  "level": "1",
  "url": "subsec-skel-tp-video-summary.html",
  "type": "Subsection",
  "number": "4.6.5",
  "title": "Video Summary",
  "body": " Video Summary  The two videos below recap this section. They show its derivations in full, so they are best watched after the workspaces above have been filled in.   The equation of the tangent plane to at , the normal vector and the normal line.     The differential against the actual change , and the linearization .    "
},
{
  "id": "fig-skel-tp-video-tangent-plane",
  "level": "2",
  "url": "subsec-skel-tp-video-summary.html#fig-skel-tp-video-tangent-plane",
  "type": "Figure",
  "number": "4.6.22",
  "title": "",
  "body": " The equation of the tangent plane to at , the normal vector and the normal line.   "
},
{
  "id": "fig-skel-tp-video-approximation",
  "level": "2",
  "url": "subsec-skel-tp-video-summary.html#fig-skel-tp-video-approximation",
  "type": "Figure",
  "number": "4.6.23",
  "title": "",
  "body": " The differential against the actual change , and the linearization .   "
},
{
  "id": "subsec-skel-local-extrema",
  "level": "1",
  "url": "subsec-skel-local-extrema.html",
  "type": "Subsection",
  "number": "4.7.1",
  "title": "Local Maximum and Local Minimum",
  "body": " Local Maximum and Local Minimum   Local Maximum and Local Minimum   Let the domain of the function contain the point . Then      is a local minimum if for all the points in an open disk centered at .     is a local maximum if for all the points in an open disk centered at .       Test the definition on two surfaces you already know, and , at the origin.     Blank workspace, with a last row for what each of the two functions has at the origin.     The paraboloid near the origin.     An open disk in the domain of centered at .   An open disk centred at the origin.   An open disk in the x y plane, centered at the origin, drawn with a dashed red boundary and shaded gray. The center point 0, 0 is marked in green.       The paraboloid near the origin.     The trace of the surface in the plane .   A parabola through the origin opening downward.   The parabola z equals negative x squared, opening downward, which is the trace of the surface z equals negative x squared minus y squared in the plane y equals 0. The origin is marked in green.       Theorem I   If has a local maximum or minimum at an interior point of its domain and if the first partial derivatives exist there, then     Check on , and say which way the implication of the theorem runs.     Blank workspace, with a last row for the direction of the implication in the theorem.     Critical Point   An interior point of the domain of a function where both and are zero or where one or both of and do not exist is a critical point of . Note that not every critical point is a local extremum.     A Critical Point Where Both Partial Derivatives Are Zero   Find the critical points of the function .   Solution. (Compare with .)     Blank workspace, with a last row for the critical points of f.       The graph of .   A bowl-shaped surface opening upward above the x y plane.   A gray paraboloid opening upward, the graph of f, drawn over a disc of the x y plane in the first quadrant, with the x, y and z axes.       A Critical Point Where the Partial Derivatives Do Not Exist   Find the critical points of the function .   Solution. (Compare with .)     Blank workspace, with a last row for the critical points of f.       The graph of .   A cone opening upward, standing on its tip at the origin.   A gray cone opening upward with its tip at the origin, the graph of f, with the x, y and z axes.       sets the surfaces of this section beside curves of one variable.   Curves beside the surfaces , , and .    "
},
{
  "id": "def-skel-local-extrema",
  "level": "2",
  "url": "subsec-skel-local-extrema.html#def-skel-local-extrema",
  "type": "Definition",
  "number": "4.7.1",
  "title": "Local Maximum and Local Minimum.",
  "body": " Local Maximum and Local Minimum   Let the domain of the function contain the point . Then      is a local minimum if for all the points in an open disk centered at .     is a local maximum if for all the points in an open disk centered at .      "
},
{
  "id": "fig-skel-local-min-video",
  "level": "2",
  "url": "subsec-skel-local-extrema.html#fig-skel-local-min-video",
  "type": "Figure",
  "number": "4.7.2",
  "title": "",
  "body": " The paraboloid near the origin.   "
},
{
  "id": "fig-skel-local-min-disk",
  "level": "2",
  "url": "subsec-skel-local-extrema.html#fig-skel-local-min-disk",
  "type": "Figure",
  "number": "4.7.3",
  "title": "",
  "body": " An open disk in the domain of centered at .   An open disk centred at the origin.   An open disk in the x y plane, centered at the origin, drawn with a dashed red boundary and shaded gray. The center point 0, 0 is marked in green.     "
},
{
  "id": "fig-skel-local-max-video",
  "level": "2",
  "url": "subsec-skel-local-extrema.html#fig-skel-local-max-video",
  "type": "Figure",
  "number": "4.7.4",
  "title": "",
  "body": " The paraboloid near the origin.   "
},
{
  "id": "fig-skel-local-max-trace",
  "level": "2",
  "url": "subsec-skel-local-extrema.html#fig-skel-local-max-trace",
  "type": "Figure",
  "number": "4.7.5",
  "title": "",
  "body": " The trace of the surface in the plane .   A parabola through the origin opening downward.   The parabola z equals negative x squared, opening downward, which is the trace of the surface z equals negative x squared minus y squared in the plane y equals 0. The origin is marked in green.     "
},
{
  "id": "thm-skel-first-derivative-test",
  "level": "2",
  "url": "subsec-skel-local-extrema.html#thm-skel-first-derivative-test",
  "type": "Theorem",
  "number": "4.7.6",
  "title": "Theorem I.",
  "body": " Theorem I   If has a local maximum or minimum at an interior point of its domain and if the first partial derivatives exist there, then    "
},
{
  "id": "def-skel-critical-point",
  "level": "2",
  "url": "subsec-skel-local-extrema.html#def-skel-critical-point",
  "type": "Definition",
  "number": "4.7.7",
  "title": "Critical Point.",
  "body": " Critical Point   An interior point of the domain of a function where both and are zero or where one or both of and do not exist is a critical point of . Note that not every critical point is a local extremum.   "
},
{
  "id": "ex-skel-critical-point-zero-partials",
  "level": "2",
  "url": "subsec-skel-local-extrema.html#ex-skel-critical-point-zero-partials",
  "type": "Example",
  "number": "4.7.8",
  "title": "A Critical Point Where Both Partial Derivatives Are Zero.",
  "body": " A Critical Point Where Both Partial Derivatives Are Zero   Find the critical points of the function .   Solution. (Compare with .)     Blank workspace, with a last row for the critical points of f.     "
},
{
  "id": "fig-skel-critical-point-zero-partials",
  "level": "2",
  "url": "subsec-skel-local-extrema.html#fig-skel-critical-point-zero-partials",
  "type": "Figure",
  "number": "4.7.9",
  "title": "",
  "body": " The graph of .   A bowl-shaped surface opening upward above the x y plane.   A gray paraboloid opening upward, the graph of f, drawn over a disc of the x y plane in the first quadrant, with the x, y and z axes.     "
},
{
  "id": "ex-skel-critical-point-cone",
  "level": "2",
  "url": "subsec-skel-local-extrema.html#ex-skel-critical-point-cone",
  "type": "Example",
  "number": "4.7.10",
  "title": "A Critical Point Where the Partial Derivatives Do Not Exist.",
  "body": " A Critical Point Where the Partial Derivatives Do Not Exist   Find the critical points of the function .   Solution. (Compare with .)     Blank workspace, with a last row for the critical points of f.     "
},
{
  "id": "fig-skel-critical-point-cone",
  "level": "2",
  "url": "subsec-skel-local-extrema.html#fig-skel-critical-point-cone",
  "type": "Figure",
  "number": "4.7.11",
  "title": "",
  "body": " The graph of .   A cone opening upward, standing on its tip at the origin.   A gray cone opening upward with its tip at the origin, the graph of f, with the x, y and z axes.     "
},
{
  "id": "fig-skel-critical-1d-2d-video",
  "level": "2",
  "url": "subsec-skel-local-extrema.html#fig-skel-critical-1d-2d-video",
  "type": "Figure",
  "number": "4.7.12",
  "title": "",
  "body": " Curves beside the surfaces , , and .   "
},
{
  "id": "subsec-skel-saddle-example",
  "level": "1",
  "url": "subsec-skel-saddle-example.html",
  "type": "Subsection",
  "number": "4.7.2",
  "title": "Saddle Point",
  "body": " Saddle Point   Saddle Point   A differentiable function has a saddle point at a critical point if in every open disk centered at there are domain points where and domain points where . The corresponding point on the surface is called a saddle point of the surface.     Saddle Point   Consider the function   Show that has a saddle point at .   Solution. (Compare with .)     Blank workspace, with a last row for the conclusion.     The hyperbolic paraboloid .     The traces of in the planes (blue) and (red).   Two parabolas through the origin, one opening upward and one opening downward.   Two parabolas through the origin showing the traces of the hyperbolic paraboloid z equals y squared over 3 minus x squared over 3, drawn on one pair of axes: the horizontal axis stands for x or y and the vertical axis is z. The blue parabola opens upward and is the trace in the plane x equals 0. The red parabola opens downward and is the trace in the plane y equals 0. They meet at the origin.        "
},
{
  "id": "def-skel-saddle-point",
  "level": "2",
  "url": "subsec-skel-saddle-example.html#def-skel-saddle-point",
  "type": "Definition",
  "number": "4.7.13",
  "title": "Saddle Point.",
  "body": " Saddle Point   A differentiable function has a saddle point at a critical point if in every open disk centered at there are domain points where and domain points where . The corresponding point on the surface is called a saddle point of the surface.   "
},
{
  "id": "ex-skel-saddle-point",
  "level": "2",
  "url": "subsec-skel-saddle-example.html#ex-skel-saddle-point",
  "type": "Example",
  "number": "4.7.14",
  "title": "Saddle Point.",
  "body": " Saddle Point   Consider the function   Show that has a saddle point at .   Solution. (Compare with .)     Blank workspace, with a last row for the conclusion.     The hyperbolic paraboloid .     The traces of in the planes (blue) and (red).   Two parabolas through the origin, one opening upward and one opening downward.   Two parabolas through the origin showing the traces of the hyperbolic paraboloid z equals y squared over 3 minus x squared over 3, drawn on one pair of axes: the horizontal axis stands for x or y and the vertical axis is z. The blue parabola opens upward and is the trace in the plane x equals 0. The red parabola opens downward and is the trace in the plane y equals 0. They meet at the origin.       "
},
{
  "id": "subsec-skel-second-derivative-test",
  "level": "1",
  "url": "subsec-skel-second-derivative-test.html",
  "type": "Subsection",
  "number": "4.7.3",
  "title": "The Second Derivative Test",
  "body": " The Second Derivative Test   Theorem II (The Second Derivative Test)   Suppose that and its first and second partial derivatives are continuous throughout a disk centered at and that . Then      has a local maximum at if and at .     has a local minimum at if and at .     has a saddle point at if at .     The test is inconclusive at if at . In this case, we must find some other way to determine the behavior of at .       Why the test works is explained at the end of this section, in .  The expression is called the discriminant or the Hessian of , and it is easiest to remember as a determinant:   Before using the test, describe in your own words how it reaches its verdict, and say why may use for both off-diagonal entries.     Blank workspace, with a last row for why the mixed partial derivative appears twice.     Finding Local Extrema and Saddle Points   Find the local maximum and minimum values and saddle points of the function    Solution. (Compare with .)     Blank workspace, with a last row for the local maxima, local minima and saddle points.     Empty coordinate grid from negative one and a half to one and a half in both directions.     The surface .       Shortest Distance to a Plane   Find the shortest distance from the point to the plane .   Solution.      Blank workspace, with a last row for the shortest distance.      "
},
{
  "id": "thm-skel-second-derivative-test",
  "level": "2",
  "url": "subsec-skel-second-derivative-test.html#thm-skel-second-derivative-test",
  "type": "Theorem",
  "number": "4.7.17",
  "title": "Theorem II (The Second Derivative Test).",
  "body": " Theorem II (The Second Derivative Test)   Suppose that and its first and second partial derivatives are continuous throughout a disk centered at and that . Then      has a local maximum at if and at .     has a local minimum at if and at .     has a saddle point at if at .     The test is inconclusive at if at . In this case, we must find some other way to determine the behavior of at .      "
},
{
  "id": "subsec-skel-second-derivative-test-4",
  "level": "2",
  "url": "subsec-skel-second-derivative-test.html#subsec-skel-second-derivative-test-4",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "discriminant Hessian "
},
{
  "id": "ex-skel-quartic-extrema",
  "level": "2",
  "url": "subsec-skel-second-derivative-test.html#ex-skel-quartic-extrema",
  "type": "Example",
  "number": "4.7.18",
  "title": "Finding Local Extrema and Saddle Points.",
  "body": " Finding Local Extrema and Saddle Points   Find the local maximum and minimum values and saddle points of the function    Solution. (Compare with .)     Blank workspace, with a last row for the local maxima, local minima and saddle points.     Empty coordinate grid from negative one and a half to one and a half in both directions.     The surface .     "
},
{
  "id": "ex-skel-shortest-distance",
  "level": "2",
  "url": "subsec-skel-second-derivative-test.html#ex-skel-shortest-distance",
  "type": "Example",
  "number": "4.7.20",
  "title": "Shortest Distance to a Plane.",
  "body": " Shortest Distance to a Plane   Find the shortest distance from the point to the plane .   Solution.      Blank workspace, with a last row for the shortest distance.     "
},
{
  "id": "subsec-skel-absolute-extrema",
  "level": "1",
  "url": "subsec-skel-absolute-extrema.html",
  "type": "Subsection",
  "number": "4.7.4",
  "title": "Absolute Maximum and Absolute Minimum",
  "body": " Absolute Maximum and Absolute Minimum  In the next example, we will see how to find absolute extrema of a function over a closed bounded region .   Absolute Extrema over a Rectangle   Find the absolute maximum and minimum values of the function on the rectangle    Solution. (Compare with .)     Blank workspace, with a last row for the absolute maximum and minimum values.     The closed bounded rectangle with its four edges , , , and .     The rectangle and its four edges.   A rectangle with its four edges labelled.   The rectangle R in the x y plane, with corners at the origin, 3, 0, 3, 2, and 0, 2, shaded gray. Its four edges are labeled L 1 along the bottom, L 2 along the right, L 3 along the top, and L 4 along the left.       The surface over the rectangle .      "
},
{
  "id": "ex-skel-absolute-extrema",
  "level": "2",
  "url": "subsec-skel-absolute-extrema.html#ex-skel-absolute-extrema",
  "type": "Example",
  "number": "4.7.21",
  "title": "Absolute Extrema over a Rectangle.",
  "body": " Absolute Extrema over a Rectangle   Find the absolute maximum and minimum values of the function on the rectangle    Solution. (Compare with .)     Blank workspace, with a last row for the absolute maximum and minimum values.     The closed bounded rectangle with its four edges , , , and .     The rectangle and its four edges.   A rectangle with its four edges labelled.   The rectangle R in the x y plane, with corners at the origin, 3, 0, 3, 2, and 0, 2, shaded gray. Its four edges are labeled L 1 along the bottom, L 2 along the right, L 3 along the top, and L 4 along the left.       The surface over the rectangle .     "
},
{
  "id": "subsec-skel-equilibrium-stability",
  "level": "1",
  "url": "subsec-skel-equilibrium-stability.html",
  "type": "Subsection",
  "number": "4.7.5",
  "title": "*A Physical Application: Equilibrium and Stability",
  "body": " *A Physical Application: Equilibrium and Stability  Consider a marble that rolls on the surface under the influence of gravity. If we measure heights from the -plane, the potential energy of the marble at the point of the surface is where is the mass of the marble and is the acceleration due to gravity. The marble is in equilibrium at a point where the force along the surface vanishes, which happens exactly where both partial derivatives of the potential energy are zero:   Say what means mathematically, and what the second derivative test then tells you physically.     Blank workspace, with a last row for what the equilibrium points are.     Equilibrium and Stability of a Marble   A marble rests at the origin on each of the following three surfaces:   Show that is an equilibrium point in each case, and determine whether the equilibrium is stable or unstable.   Solution. (Compare with .)     Blank workspace, with a last row for the verdict on each of the three surfaces.     A marble at the origin on each of the three surfaces.    State the general principle these three cases illustrate.     Blank workspace, with a last row for the general principle.     Two cross-sections of the potential energy through an equilibrium point, with the force on a displaced marble.   Two parabolas through the origin with force arrows: toward the origin on one, away from it on the other.   Two cross-sections of the potential energy through an equilibrium point at the origin, where a green marble sits. The blue curve opens upward, with force arrows pointing back toward the equilibrium. The red curve opens downward, with force arrows pointing away from it.        "
},
{
  "id": "subsec-skel-equilibrium-stability-2",
  "level": "2",
  "url": "subsec-skel-equilibrium-stability.html#subsec-skel-equilibrium-stability-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "equilibrium "
},
{
  "id": "ex-skel-marble-stability",
  "level": "2",
  "url": "subsec-skel-equilibrium-stability.html#ex-skel-marble-stability",
  "type": "Example",
  "number": "4.7.25",
  "title": "Equilibrium and Stability of a Marble.",
  "body": " Equilibrium and Stability of a Marble   A marble rests at the origin on each of the following three surfaces:   Show that is an equilibrium point in each case, and determine whether the equilibrium is stable or unstable.   Solution. (Compare with .)     Blank workspace, with a last row for the verdict on each of the three surfaces.     A marble at the origin on each of the three surfaces.    State the general principle these three cases illustrate.     Blank workspace, with a last row for the general principle.     Two cross-sections of the potential energy through an equilibrium point, with the force on a displaced marble.   Two parabolas through the origin with force arrows: toward the origin on one, away from it on the other.   Two cross-sections of the potential energy through an equilibrium point at the origin, where a green marble sits. The blue curve opens upward, with force arrows pointing back toward the equilibrium. The red curve opens downward, with force arrows pointing away from it.       "
},
{
  "id": "subsec-skel-fmv-why-second-derivative-test",
  "level": "1",
  "url": "subsec-skel-fmv-why-second-derivative-test.html",
  "type": "Subsection",
  "number": "4.7.6",
  "title": "Why the Second Derivative Test Works",
  "body": " Why the Second Derivative Test Works  Where do the conditions of come from? The key idea is to take the directional derivative twice . At a critical point every direction looks flat to the first derivative, so we ask the second derivative how the surface curves as we walk away from the point in each direction. The video animates the argument; the equations that appear in it are the ones you will derive below.   Slicing a surface through a critical point in a rotating unit direction .      Slicing the surface in a direction  Suppose has continuous first and second partial derivatives near a critical point , so that . Fix a unit vector and walk away from the critical point along the line through in the direction of . Write down the height of the surface above that line as a single-variable function , the slice of the surface cut by the vertical plane through containing .     Blank workspace, with a last row for the height of the surface along the line.       The first directional derivative  Find and its value at the critical point, and say what that value tells you.     Blank workspace, with a last row for the value of the first derivative of the slice at the critical point.       The second directional derivative  Find the second directional derivative .     Blank workspace, with a last row for the second directional derivative.     The Second Directional Derivative      The number is the curvature of the slice at the critical point. Say what its sign means, and what it must do across all directions at a local minimum, at a local maximum and at a saddle point.     Blank workspace, with a last row for the condition at a local minimum, a local maximum and a saddle point.    Writing turns into a function of the direction angle alone. Write it down, and evaluate it for the three surfaces of .     Blank workspace, with a last row for the second directional derivative on each of the three surfaces.       Completing the square: the discriminant appears  Checking the sign of one direction at a time is impossible; there are infinitely many directions. Instead, assuming , write with a completed square.     Blank workspace, with a last row for the completed square.     The Completed Square      Say which numbers now control the sign of in all directions at once.     Blank workspace, with a last row for the numbers that control the sign in every direction.       Reading off the four cases  Work through the three cases , and from .     Blank box in three labelled rows, one for each case of the sign of the discriminant.    These are precisely conditions (i) (iv) of . One technical remark: the argument above examines only straight-line slices through , which by itself is not quite enough (a function can increase along every line yet fail to have a local minimum). The full proof replaces near by its second-order Taylor expansion; continuity of the second partials guarantees that when the quadratic form keeps its sign uniformly on a small disk around , which upgrades the line-by-line conclusion to a genuine local one.   "
},
{
  "id": "fig-skel-why-sdt-video",
  "level": "2",
  "url": "subsec-skel-fmv-why-second-derivative-test.html#fig-skel-why-sdt-video",
  "type": "Figure",
  "number": "4.7.28",
  "title": "",
  "body": " Slicing a surface through a critical point in a rotating unit direction .   "
},
{
  "id": "skel-par-sdt-slice-2",
  "level": "2",
  "url": "subsec-skel-fmv-why-second-derivative-test.html#skel-par-sdt-slice-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "slice "
},
{
  "id": "skel-par-sdt-second-5",
  "level": "2",
  "url": "subsec-skel-fmv-why-second-derivative-test.html#skel-par-sdt-second-5",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "curvature of the slice "
},
{
  "id": "subsec-skel-lagrange-method",
  "level": "1",
  "url": "subsec-skel-lagrange-method.html",
  "type": "Subsection",
  "number": "4.8.1",
  "title": "The Method of Lagrange Multipliers",
  "body": " The Method of Lagrange Multipliers   A First Example  Before developing the method, we look at one constrained problem that is simple enough to solve with single-variable calculus. The answer matters less than what the gradients and the level curves do at the extrema: the rest of this subsection explains those two observations and then turns them into a method.   Extrema of on a Hyperbola   Find the local maximum and minimum values of the function subject to the constraint    Solution. (Solve the constraint for , so that along the hyperbola becomes a function of one variable, and find and classify its critical points as in single-variable calculus. Then say whether either extremum is absolute.)     Blank box in four rows: the function written as a function of x alone along the hyperbola, its critical points with their classification, the local extrema of the function on the hyperbola, and whether either one is absolute.       shows the hyperbola, its two extrema, and the level curves of . Two features of this picture are the subject of the rest of this subsection.   The hyperbola and the level curves of , which are the parallel lines ; those with are drawn. The lines and are tangent to the hyperbola at the constrained minimum and at the constrained maximum , the lines cross a branch twice, and the three lines between miss the hyperbola. At both extrema the two gradients are collinear: at they are equal, and are drawn slightly apart so both are visible, and at they point in opposite directions.     hb(t) = (t, 1\/t)                    (1,1)    (-1,-1)    f=3    f=2    f=1    f=0    f=-1    f=-2    f=-3    xy=1    \\nabla f    \\nabla g    \\nabla f    \\nabla g                              , to explore: a point on the hyperbola carries , and the level line of through it.       The same picture in space: over the hyperbola the plane carries two curves, and a horizontal line on the plane touches each of them at its lowest or its highest point.     Read the two features off the figure. (Compute and at each extremum and compare their directions, then do the same at one other point of the hyperbola, say . Finally say what the level lines do to the hyperbola at the extrema, and what the gray level lines do instead.)     Blank box in four rows: the two gradients at the point one comma one, the two gradients at the point negative one comma negative one, the two gradients at one other point of the hyperbola, and how the level lines f equals plus or minus two and the remaining level lines meet the hyperbola.     True or False   Suppose that has a local maximum or a local minimum at a point of the constraint curve , as it does at and in , and that at . Then the level curve of through cannot cross the constraint curve at .    Justify your answer. (Let , and say where and where near the level curve. Then suppose the constraint curve crossed the level curve at , and follow along the constraint curve through . Conclude what the two curves must do to each other at .)     Blank box in three rows for justifying the true or false statement: where the function is larger and smaller on the two sides of its level curve, what would follow along the constraint curve if the two curves crossed, and what the two curves must therefore do at a constrained extremum.      , lifted into space and set moving. The graph of is the plane (red), and over the hyperbola (green) it carries the two light blue curves: we are after the low point of one and the high point of the other. A level line (red) is slid down across the picture. It touches the hyperbola at when , misses it until , and touches it again at . Then a point runs along each branch carrying and : at they line up, and at they point opposite ways, so at both extrema the two gradients are collinear.    Do not read too much into the directions. Whether the gradients point the same way or opposite ways does not tell a minimum from a maximum: the same hyperbola is described by , and writing the constraint that way reverses at every point while changing nothing else. What the two extrema have in common is that the gradients are collinear and that the level curve of is tangent to the constraint curve. We show next that none of this is an accident of the example.     Why the Gradients Must Be Collinear  The set of points satisfying the constraint is a curve in the plane: it is precisely the level curve of of value . We showed in that the gradient of a function is perpendicular to its level curves, so at every point of where , where is a unit vector tangent to at that point. To stay on the curve, any small motion away from the point must be along the tangent direction .  How does change as we move along ? By , the rate of change of in the direction of the unit tangent vector is the directional derivative  shows a point of where this rate is not zero.   A point of the constraint curve that is not a constrained extremum. The gradient is perpendicular to the curve by , but is not: it has a nonzero component (dashed) along the tangent direction , so is still changing as we move along the curve.     c(t) = (1.4*t, 1.1*sin(t))            P    g(x,y)=0    \\hat{T}    \\nabla g    \\nabla f                  Turn the picture into an argument. (Say first why the point drawn in cannot be a constrained extremum what happens to along , and what happens along . Then write what must equal at a point that is a constrained extremum, put it beside , and finish the argument: in the plane, the vectors perpendicular to one nonzero vector all lie on a single line.)     Blank box in three rows: why a point where the rate of change along the curve is nonzero cannot be an extremum, the condition that holds at a constrained extremum, and the conclusion drawn from it together with the perpendicularity of the gradient of g.     Collinear Gradients at a Constrained Extremum  At a constrained local maximum or minimum, a small motion along the curve produces no change in , so Both gradients are then perpendicular to , hence collinear: there exists some number such that     Why the gradients are collinear at a constrained extremum, for any and . The constraint curve is the level curve , so does not change as a point moves along it and , . At a constrained maximum or minimum is stationary along , so , : a tilted would have a shadow on . In the plane only one line through , the normal line, is perpendicular to , so both gradients lie on it: they are collinear, and one is a multiple of the other, . The multiplier is negative when the gradients point opposite ways and positive when they point the same way.     The constraint curve among the level curves of . A point travels along the constraint curve from to carrying the unit tangent (blue) and (red); the shaded band on is the component of along the direction of travel, and the gauge beside the picture reads off the value of . The component is negative and shrinking on the way in, zero at , and positive on the way out, so falls to the constrained minimum and rises again. Since is perpendicular to as well, the two gradients are collinear there, , and the level curve is tangent to the constraint curve.    Suppose we find the set of points satisfying the two equations Then contains the local extrema of subject to the constraint . The same reasoning applies to functions of three variables: there the constraint defines a level surface of , the gradient is perpendicular to that surface, and at a constrained extremum can have no component tangent to the surface, so once again and must be collinear.     Stating the Method   The Method of Lagrange Multipliers   Let and be differentiable functions. To find the local maximum and minimum values of subject to the constraint , find the values of , , and that simultaneously satisfy the equations     The number is called a Lagrange multiplier . The equation is a vector equation, so it holds component by component; together with the constraint it gives three equations in the three unknowns , , and . Notice that we are usually not interested in the value of itself: it is an auxiliary unknown that we eliminate along the way while solving for the coordinates of the candidate points.  Let us try the method at once on the problem that opened this subsection, where we already know the answer.   The Hyperbola, Revisited   Use the method of Lagrange multipliers to find the local extrema of subject to the constraint of .   Solution. (Compute both gradients and read one component at a time. The two component equations give and in terms of ; say why cannot be zero, then finish with the constraint. Compare the points and the multipliers with and , and say what the method did not tell you.)     Blank box in four rows: the two gradients, the component equations of the multiplier condition, the multiplier with the points it gives and the values of the function there, and what the method leaves undecided.       "
},
{
  "id": "ex-skel-lagrange-hyperbola",
  "level": "2",
  "url": "subsec-skel-lagrange-method.html#ex-skel-lagrange-hyperbola",
  "type": "Example",
  "number": "4.8.1",
  "title": "Extrema of <span class=\"process-math\">\\(f(x,y) = x + y\\)<\/span> on a Hyperbola.",
  "body": " Extrema of on a Hyperbola   Find the local maximum and minimum values of the function subject to the constraint    Solution. (Solve the constraint for , so that along the hyperbola becomes a function of one variable, and find and classify its critical points as in single-variable calculus. Then say whether either extremum is absolute.)     Blank box in four rows: the function written as a function of x alone along the hyperbola, its critical points with their classification, the local extrema of the function on the hyperbola, and whether either one is absolute.     "
},
{
  "id": "fig-skel-lagrange-hyperbola",
  "level": "2",
  "url": "subsec-skel-lagrange-method.html#fig-skel-lagrange-hyperbola",
  "type": "Figure",
  "number": "4.8.2",
  "title": "",
  "body": " The hyperbola and the level curves of , which are the parallel lines ; those with are drawn. The lines and are tangent to the hyperbola at the constrained minimum and at the constrained maximum , the lines cross a branch twice, and the three lines between miss the hyperbola. At both extrema the two gradients are collinear: at they are equal, and are drawn slightly apart so both are visible, and at they point in opposite directions.     hb(t) = (t, 1\/t)                    (1,1)    (-1,-1)    f=3    f=2    f=1    f=0    f=-1    f=-2    f=-3    xy=1    \\nabla f    \\nabla g    \\nabla f    \\nabla g                          "
},
{
  "id": "fig-skel-int-lagrange-hyperbola-manim",
  "level": "2",
  "url": "subsec-skel-lagrange-method.html#fig-skel-int-lagrange-hyperbola-manim",
  "type": "Figure",
  "number": "4.8.3",
  "title": "",
  "body": "  , to explore: a point on the hyperbola carries , and the level line of through it.   "
},
{
  "id": "fig-skel-int-lagrange-hyperbola-3d-manim",
  "level": "2",
  "url": "subsec-skel-lagrange-method.html#fig-skel-int-lagrange-hyperbola-3d-manim",
  "type": "Figure",
  "number": "4.8.4",
  "title": "",
  "body": " The same picture in space: over the hyperbola the plane carries two curves, and a horizontal line on the plane touches each of them at its lowest or its highest point.   "
},
{
  "id": "skel-exercise-lagrange-hyperbola-tangent",
  "level": "2",
  "url": "subsec-skel-lagrange-method.html#skel-exercise-lagrange-hyperbola-tangent",
  "type": "Checkpoint",
  "number": "4.8.5",
  "title": "True or False.",
  "body": " True or False   Suppose that has a local maximum or a local minimum at a point of the constraint curve , as it does at and in , and that at . Then the level curve of through cannot cross the constraint curve at .   "
},
{
  "id": "fig-skel-lagrange-hyperbola-video",
  "level": "2",
  "url": "subsec-skel-lagrange-method.html#fig-skel-lagrange-hyperbola-video",
  "type": "Figure",
  "number": "4.8.6",
  "title": "",
  "body": "  , lifted into space and set moving. The graph of is the plane (red), and over the hyperbola (green) it carries the two light blue curves: we are after the low point of one and the high point of the other. A level line (red) is slid down across the picture. It touches the hyperbola at when , misses it until , and touches it again at . Then a point runs along each branch carrying and : at they line up, and at they point opposite ways, so at both extrema the two gradients are collinear.   "
},
{
  "id": "fig-skel-lagrange-tangent",
  "level": "2",
  "url": "subsec-skel-lagrange-method.html#fig-skel-lagrange-tangent",
  "type": "Figure",
  "number": "4.8.7",
  "title": "",
  "body": " A point of the constraint curve that is not a constrained extremum. The gradient is perpendicular to the curve by , but is not: it has a nonzero component (dashed) along the tangent direction , so is still changing as we move along the curve.     c(t) = (1.4*t, 1.1*sin(t))            P    g(x,y)=0    \\hat{T}    \\nabla g    \\nabla f                 "
},
{
  "id": "fig-skel-lagrange-perpendicular-video",
  "level": "2",
  "url": "subsec-skel-lagrange-method.html#fig-skel-lagrange-perpendicular-video",
  "type": "Figure",
  "number": "4.8.8",
  "title": "",
  "body": " Why the gradients are collinear at a constrained extremum, for any and . The constraint curve is the level curve , so does not change as a point moves along it and , . At a constrained maximum or minimum is stationary along , so , : a tilted would have a shadow on . In the plane only one line through , the normal line, is perpendicular to , so both gradients lie on it: they are collinear, and one is a multiple of the other, . The multiplier is negative when the gradients point opposite ways and positive when they point the same way.   "
},
{
  "id": "fig-skel-lagrange-collinear-video",
  "level": "2",
  "url": "subsec-skel-lagrange-method.html#fig-skel-lagrange-collinear-video",
  "type": "Figure",
  "number": "4.8.9",
  "title": "",
  "body": " The constraint curve among the level curves of . A point travels along the constraint curve from to carrying the unit tangent (blue) and (red); the shaded band on is the component of along the direction of travel, and the gauge beside the picture reads off the value of . The component is negative and shrinking on the way in, zero at , and positive on the way out, so falls to the constrained minimum and rises again. Since is perpendicular to as well, the two gradients are collinear there, , and the level curve is tangent to the constraint curve.   "
},
{
  "id": "thm-skel-lagrange-multipliers",
  "level": "2",
  "url": "subsec-skel-lagrange-method.html#thm-skel-lagrange-multipliers",
  "type": "Theorem",
  "number": "4.8.10",
  "title": "The Method of Lagrange Multipliers.",
  "body": " The Method of Lagrange Multipliers   Let and be differentiable functions. To find the local maximum and minimum values of subject to the constraint , find the values of , , and that simultaneously satisfy the equations    "
},
{
  "id": "subsubsec-skel-lagrange-statement-3",
  "level": "2",
  "url": "subsec-skel-lagrange-method.html#subsubsec-skel-lagrange-statement-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Lagrange multiplier "
},
{
  "id": "ex-skel-lagrange-hyperbola-revisited",
  "level": "2",
  "url": "subsec-skel-lagrange-method.html#ex-skel-lagrange-hyperbola-revisited",
  "type": "Example",
  "number": "4.8.11",
  "title": "The Hyperbola, Revisited.",
  "body": " The Hyperbola, Revisited   Use the method of Lagrange multipliers to find the local extrema of subject to the constraint of .   Solution. (Compute both gradients and read one component at a time. The two component equations give and in terms of ; say why cannot be zero, then finish with the constraint. Compare the points and the multipliers with and , and say what the method did not tell you.)     Blank box in four rows: the two gradients, the component equations of the multiplier condition, the multiplier with the points it gives and the values of the function there, and what the method leaves undecided.     "
},
{
  "id": "subsec-skel-lagrange-examples",
  "level": "1",
  "url": "subsec-skel-lagrange-examples.html",
  "type": "Subsection",
  "number": "4.8.2",
  "title": "Examples: Functions of Two Variables",
  "body": " Examples: Functions of Two Variables    Extrema on an Ellipse  In the next example, we find the greatest and smallest values of a function whose domain is restricted to a closed curve in the plane, namely an ellipse.   Extrema of on an Ellipse   Find the greatest and smallest values that the function takes over the ellipse    Solution. (First rewrite in the form that requires, then compute both gradients and read the vector equation one component at a time. Substituting one component equation into the other clears and leaves an equation in alone; it has a second root , which must be discarded say why. Finish with the constraint, evaluate at the points you get, and say what makes the largest and smallest of those values the absolute extrema.)     Blank box in five rows: the constraint written in the form g equals zero, the two gradients, the component equations of the multiplier condition, the multiplier together with the points found from the constraint, and the values of the function with the absolute maximum and minimum.       The ellipse and the level curves of . The hyperbolas are tangent to the ellipse at the four extremal points, where . The two gradients are drawn at all four points: at the maxima they point the same way ( ), and at the minima they point in opposite directions ( ). Where they overlap, the two arrows are drawn slightly apart so both are visible.     el(t) = (2.8284*cos(t), 1.4142*sin(t))  h2a(t) = (t, 2\/t)  h2b(t) = (t, -2\/t)  h1a(t) = (t, 1\/t)  h1b(t) = (t, -1\/t)                      (2,1)    (-2,-1)    (-2,1)    (2,-1)    xy=2    xy=-2    xy=1    \\frac{x^2}{8}+\\frac{y^2}{2}=1    \\nabla f    \\nabla g                           The figure is worth checking against the answer. (Pick the point , compute and there, and confirm that one is a multiple of the other with exactly the you found. Then say what the level curves do to the ellipse at the four extremal points, and what the gray level curves do instead.)     Blank box in two rows, one for the two gradients at the point two comma one with the multiplier relating them, and one for how the extremal level curves and the remaining level curves meet the ellipse.     The extrema of on the ellipse (green). Over the ellipse the saddle carries the light blue curve, which rises and falls twice on the way round, and we are after its highest and lowest points. The level curves of (red), the hyperbolas , move away from the axes as grows; the last to touch the ellipse are , at the two maxima, and , at the two minima. At all four points the gradients and line up, : the same way at the maxima ( ) and opposite ways at the minima ( ).       Absolute Extrema on a Circle   Absolute Extrema on a Circle   Find the absolute maximum and minimum of , given the constraint .  Completing the squares shows that so the graph of is a paraboloid with vertex at , and the level curves of are the circles centered at . The constraint is a circle of radius centered at the origin. Restricting to that circle traces a curve on the paraboloid, and we are after the highest and lowest points of that curve.   Solution. (Compute both gradients and read component by component. Here adding the two component equations is what unlocks the system: it factors, and one of the two cases it offers is impossible substitute that value of back and say what goes wrong. The other case plus the constraint gives the points; evaluate there using , and say why these are the absolute extrema.)     Blank box in five rows: the two gradients, the component equations, the equation obtained by adding them together with the case that has to be ruled out, the points found from the constraint, and the values of the function with the absolute extrema.      There is a second, purely geometric route to the same two numbers. (By , on any point of the plane is plus the square of the distance to . Find the points of the constraint circle farthest from and nearest to  the center of that circle is the origin, and sits inside it and recompute the two extreme values from their distances.)     Blank box in two rows, one for the point of the constraint circle farthest from the vertex with its distance and the value of the function there, and one for the nearest point treated the same way.    Note also that in the gradients and point in the same direction at both extrema, but with different multipliers. (Get each one from the component equation .)     Blank box in two rows, one for the value of the multiplier at the constrained minimum and one for its value at the constrained maximum.    The video below animates this picture. The completed-square form shows that, with no constraint, would take its least possible value at the vertex the bottom of the paraboloid. But that vertex lies inside the constraint circle (a distance from the origin), so it is not available to us here: the method of Lagrange multipliers instead locates the highest and lowest points of  along the circle. As the level circles of expand outward from , the first one to reach the constraint circle gives the constrained minimum and the last gives the maximum; at each of these contacts the two circles are tangent and is parallel to .   The extrema of on the constraint circle (green). Over that circle the paraboloid carries the light blue curve, and we are after its highest and lowest points. The level circles of (red), centered at the vertex where , expand until they touch the constraint circle; the first contact is the constrained minimum and the last is the maximum , and at both the gradients and line up, .     The constraint circle and three level curves of , which are circles centered at . The extreme level curves are tangent to the constraint circle, while an intermediate level curve (dashed) crosses it. At each point of tangency .     cc(t) = (2*cos(t), 2*sin(t))  lmin(t) = (1 + 0.5858*cos(t), -1 + 0.5858*sin(t))  lmax(t) = (1 + 3.4142*cos(t), -1 + 3.4142*sin(t))  lmid(t) = (1 + 2*cos(t), -1 + 2*sin(t))                (1,-1)    (-\\sqrt 2,\\sqrt 2)      (\\sqrt 2,-\\sqrt 2)    x^2+y^2=4    f=9+4\\sqrt 2    f=9-4\\sqrt 2    f=7    \\nabla f    \\nabla g    \\nabla f    \\nabla g                           Two Applications  We close the two-variable examples with two problems from outside the classroom: one from a sawmill, and one from the beach that turns out to be a law of optics.   The Strongest Beam Cut from a Log   A sawmill cuts a rectangular beam from a round log inches in diameter. The strength of a beam, that is, the load it can carry before it breaks in bending, is proportional to its width times the square of its depth: where the constant depends only on the wood. What width and depth give the strongest beam?   The end of the log, with the beam cut from it. The corners of the beam lie on the edge of the log, so its diagonal is a diameter.   A circle with a rectangle inscribed in it, of width w and depth h, and a dashed diagonal of length 12 inches.   A circle, the end of a log, with a rectangle inscribed in it, the beam. The rectangle is taller than it is wide: its horizontal side is labeled w and its vertical side h. A dashed diagonal of the rectangle passes through the center of the circle and is labeled 12 inches.             12\\text{ in}  w  h               Solution. (Write the constraint that ties and to the diameter of the log, as suggests, and apply to ; the constant plays no part. Say why the point you find gives the maximum, and compare it with the square beam.)     Blank box in five rows: the constraint, the two gradients, the component equations of the multiplier condition, the width and depth of the beam, and the reason this is the maximum together with a comparison with the square beam.       The Lifeguard's Path and the Law of Refraction   A lifeguard at , standing meters from the water's edge, sees a swimmer in trouble at , which is meters out from the shore and meters down the beach. She runs at speed on the sand and swims at the slower speed . Show that on the fastest route, the angles and that the run and the swim make with the perpendicular to the shoreline satisfy    The fastest route from the lifeguard at to the swimmer at , drawn to scale for , and meters, with and meters per second.   A path from a point A on the sand to a point B in the water, bending at the shoreline, with the angles it makes with the perpendicular to the shoreline.   A horizontal shoreline separates the sand, below, from the water, above. The lifeguard is at the point A on the sand, a distance a from the shoreline, and the swimmer at the point B in the water, a distance b from it. A route runs in a straight line from A to a point P on the shoreline and then in a straight line from P to B. Measured along the shoreline, P is a distance x from the point opposite A and a distance y from the point opposite B. A dashed line through P is perpendicular to the shoreline. The run makes a large angle, theta 1, with it, and the swim a small angle, theta 2.               \\theta_1    \\theta_2    A  B   P  a  b  x  y  \\text{water: speed } v_2  \\text{sand: speed } v_1                    Solution. (Let and be the distances along the shore that she covers while running and while swimming, as in . Write the travel time and the constraint, apply , and read and off the two right triangles of the figure. Say why a fastest route exists.)     Blank box in four rows: the travel time and the constraint, the component equations of the multiplier condition, the sines of the two angles read from the figure, and the conclusion with the reason a fastest route exists.      Since , the condition forces : she should not head straight for the swimmer, but run farther along the sand, where she is fast, and shorten the swim. For the numbers of , solving the condition numerically gives meters. She enters the water only about meters short of the point opposite the swimmer and arrives in seconds, almost seconds sooner than along the straight line from to .  Light obeys the same rule. Passing from air into water, where it travels more slowly, a ray of light follows the path of least time, and the condition of is Snell's law of refraction. It is the reason a straw looks bent in a glass of water.   "
},
{
  "id": "ex-skel-lagrange-ellipse",
  "level": "2",
  "url": "subsec-skel-lagrange-examples.html#ex-skel-lagrange-ellipse",
  "type": "Example",
  "number": "4.8.12",
  "title": "Extrema of <span class=\"process-math\">\\(f(x,y) = xy\\)<\/span> on an Ellipse.",
  "body": " Extrema of on an Ellipse   Find the greatest and smallest values that the function takes over the ellipse    Solution. (First rewrite in the form that requires, then compute both gradients and read the vector equation one component at a time. Substituting one component equation into the other clears and leaves an equation in alone; it has a second root , which must be discarded say why. Finish with the constraint, evaluate at the points you get, and say what makes the largest and smallest of those values the absolute extrema.)     Blank box in five rows: the constraint written in the form g equals zero, the two gradients, the component equations of the multiplier condition, the multiplier together with the points found from the constraint, and the values of the function with the absolute maximum and minimum.     "
},
{
  "id": "fig-skel-lagrange-ellipse-prefigure",
  "level": "2",
  "url": "subsec-skel-lagrange-examples.html#fig-skel-lagrange-ellipse-prefigure",
  "type": "Figure",
  "number": "4.8.13",
  "title": "",
  "body": " The ellipse and the level curves of . The hyperbolas are tangent to the ellipse at the four extremal points, where . The two gradients are drawn at all four points: at the maxima they point the same way ( ), and at the minima they point in opposite directions ( ). Where they overlap, the two arrows are drawn slightly apart so both are visible.     el(t) = (2.8284*cos(t), 1.4142*sin(t))  h2a(t) = (t, 2\/t)  h2b(t) = (t, -2\/t)  h1a(t) = (t, 1\/t)  h1b(t) = (t, -1\/t)                      (2,1)    (-2,-1)    (-2,1)    (2,-1)    xy=2    xy=-2    xy=1    \\frac{x^2}{8}+\\frac{y^2}{2}=1    \\nabla f    \\nabla g                          "
},
{
  "id": "fig-skel-lagrange-ellipse-video",
  "level": "2",
  "url": "subsec-skel-lagrange-examples.html#fig-skel-lagrange-ellipse-video",
  "type": "Figure",
  "number": "4.8.14",
  "title": "",
  "body": " The extrema of on the ellipse (green). Over the ellipse the saddle carries the light blue curve, which rises and falls twice on the way round, and we are after its highest and lowest points. The level curves of (red), the hyperbolas , move away from the axes as grows; the last to touch the ellipse are , at the two maxima, and , at the two minima. At all four points the gradients and line up, : the same way at the maxima ( ) and opposite ways at the minima ( ).   "
},
{
  "id": "ex-skel-lagrange-circle",
  "level": "2",
  "url": "subsec-skel-lagrange-examples.html#ex-skel-lagrange-circle",
  "type": "Example",
  "number": "4.8.15",
  "title": "Absolute Extrema on a Circle.",
  "body": " Absolute Extrema on a Circle   Find the absolute maximum and minimum of , given the constraint .  Completing the squares shows that so the graph of is a paraboloid with vertex at , and the level curves of are the circles centered at . The constraint is a circle of radius centered at the origin. Restricting to that circle traces a curve on the paraboloid, and we are after the highest and lowest points of that curve.   Solution. (Compute both gradients and read component by component. Here adding the two component equations is what unlocks the system: it factors, and one of the two cases it offers is impossible substitute that value of back and say what goes wrong. The other case plus the constraint gives the points; evaluate there using , and say why these are the absolute extrema.)     Blank box in five rows: the two gradients, the component equations, the equation obtained by adding them together with the case that has to be ruled out, the points found from the constraint, and the values of the function with the absolute extrema.     "
},
{
  "id": "fig-skel-lagrange-circle-video",
  "level": "2",
  "url": "subsec-skel-lagrange-examples.html#fig-skel-lagrange-circle-video",
  "type": "Figure",
  "number": "4.8.16",
  "title": "",
  "body": " The extrema of on the constraint circle (green). Over that circle the paraboloid carries the light blue curve, and we are after its highest and lowest points. The level circles of (red), centered at the vertex where , expand until they touch the constraint circle; the first contact is the constrained minimum and the last is the maximum , and at both the gradients and line up, .   "
},
{
  "id": "fig-skel-lagrange-circle-prefigure",
  "level": "2",
  "url": "subsec-skel-lagrange-examples.html#fig-skel-lagrange-circle-prefigure",
  "type": "Figure",
  "number": "4.8.17",
  "title": "",
  "body": " The constraint circle and three level curves of , which are circles centered at . The extreme level curves are tangent to the constraint circle, while an intermediate level curve (dashed) crosses it. At each point of tangency .     cc(t) = (2*cos(t), 2*sin(t))  lmin(t) = (1 + 0.5858*cos(t), -1 + 0.5858*sin(t))  lmax(t) = (1 + 3.4142*cos(t), -1 + 3.4142*sin(t))  lmid(t) = (1 + 2*cos(t), -1 + 2*sin(t))                (1,-1)    (-\\sqrt 2,\\sqrt 2)      (\\sqrt 2,-\\sqrt 2)    x^2+y^2=4    f=9+4\\sqrt 2    f=9-4\\sqrt 2    f=7    \\nabla f    \\nabla g    \\nabla f    \\nabla g                      "
},
{
  "id": "ex-skel-lagrange-beam",
  "level": "2",
  "url": "subsec-skel-lagrange-examples.html#ex-skel-lagrange-beam",
  "type": "Example",
  "number": "4.8.18",
  "title": "The Strongest Beam Cut from a Log.",
  "body": " The Strongest Beam Cut from a Log   A sawmill cuts a rectangular beam from a round log inches in diameter. The strength of a beam, that is, the load it can carry before it breaks in bending, is proportional to its width times the square of its depth: where the constant depends only on the wood. What width and depth give the strongest beam?   The end of the log, with the beam cut from it. The corners of the beam lie on the edge of the log, so its diagonal is a diameter.   A circle with a rectangle inscribed in it, of width w and depth h, and a dashed diagonal of length 12 inches.   A circle, the end of a log, with a rectangle inscribed in it, the beam. The rectangle is taller than it is wide: its horizontal side is labeled w and its vertical side h. A dashed diagonal of the rectangle passes through the center of the circle and is labeled 12 inches.             12\\text{ in}  w  h               Solution. (Write the constraint that ties and to the diameter of the log, as suggests, and apply to ; the constant plays no part. Say why the point you find gives the maximum, and compare it with the square beam.)     Blank box in five rows: the constraint, the two gradients, the component equations of the multiplier condition, the width and depth of the beam, and the reason this is the maximum together with a comparison with the square beam.     "
},
{
  "id": "ex-skel-lagrange-lifeguard",
  "level": "2",
  "url": "subsec-skel-lagrange-examples.html#ex-skel-lagrange-lifeguard",
  "type": "Example",
  "number": "4.8.20",
  "title": "The Lifeguard’s Path and the Law of Refraction.",
  "body": " The Lifeguard's Path and the Law of Refraction   A lifeguard at , standing meters from the water's edge, sees a swimmer in trouble at , which is meters out from the shore and meters down the beach. She runs at speed on the sand and swims at the slower speed . Show that on the fastest route, the angles and that the run and the swim make with the perpendicular to the shoreline satisfy    The fastest route from the lifeguard at to the swimmer at , drawn to scale for , and meters, with and meters per second.   A path from a point A on the sand to a point B in the water, bending at the shoreline, with the angles it makes with the perpendicular to the shoreline.   A horizontal shoreline separates the sand, below, from the water, above. The lifeguard is at the point A on the sand, a distance a from the shoreline, and the swimmer at the point B in the water, a distance b from it. A route runs in a straight line from A to a point P on the shoreline and then in a straight line from P to B. Measured along the shoreline, P is a distance x from the point opposite A and a distance y from the point opposite B. A dashed line through P is perpendicular to the shoreline. The run makes a large angle, theta 1, with it, and the swim a small angle, theta 2.               \\theta_1    \\theta_2    A  B   P  a  b  x  y  \\text{water: speed } v_2  \\text{sand: speed } v_1                    Solution. (Let and be the distances along the shore that she covers while running and while swimming, as in . Write the travel time and the constraint, apply , and read and off the two right triangles of the figure. Say why a fastest route exists.)     Blank box in four rows: the travel time and the constraint, the component equations of the multiplier condition, the sines of the two angles read from the figure, and the conclusion with the reason a fastest route exists.     "
},
{
  "id": "subsubsec-skel-lagrange-applications-6",
  "level": "2",
  "url": "subsec-skel-lagrange-examples.html#subsubsec-skel-lagrange-applications-6",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Snell's law "
},
{
  "id": "subsec-skel-lagrange-three-variables",
  "level": "1",
  "url": "subsec-skel-lagrange-three-variables.html",
  "type": "Subsection",
  "number": "4.8.3",
  "title": "Examples: Functions of Three Variables",
  "body": " Examples: Functions of Three Variables   The method works the same way for functions of three variables, with the variable added. Why it works is explained at the end of : the constraint is then a level surface of , is perpendicular to it, and at a constrained extremum has no component tangent to it. The same reasoning, for any number of variables, is at the end of this section, in .   The Method of Lagrange Multipliers in Three Variables   Let and be differentiable functions. To find the local maximum and minimum values of subject to the constraint , find the values of , , , and that simultaneously satisfy the equations     The vector equation now has three components, so together with the constraint it gives four equations in the four unknowns , , , and .     Shortest Distance to a Plane  This problem has come up twice before. In we found the shortest distance from a point to a plane by substituting the equation of the plane into the distance function and minimizing the resulting function of two variables with the second derivative test. And gives the distance from a point to a plane directly, by projecting onto the normal vector of the plane, in the formula . In the next example we solve the same problem with Lagrange multipliers, and then once more using the normal vector to the plane.   Shortest Distance to a Plane, Revisited   Find the shortest distance from the point to the plane .   Solution. (Minimize the square of the distance rather than the distance itself, and say why that is legitimate. Write the plane as , take both gradients, and solve the three component equations for , and in terms of ; the constraint then pins down in one line. Report the closest point and the distance.)     Blank box in four rows: the function to minimize together with the constraint function, the two gradients, the coordinates in terms of the multiplier followed by the value of the multiplier, and the closest point with the resulting distance.       A schematic, edge-on view of the plane and the point . The shortest segment from to the plane is along the normal vector ; the dashed segments, which reach the plane in any other direction, are longer.              P_0(1,0,-2)    P\\left(\\frac{11}{6},\\frac{5}{3},-\\frac{7}{6}\\right)    x+2y+z=4    d=\\frac{5}{6}\\sqrt{6}    \\mathbf n=\\hat{\\imath}+2\\,\\hat{\\jmath}+\\hat{k}                    Another solution, using the normal to the plane. ( says that the shortest segment meets the plane at a right angle, so is parallel to the normal vector of the plane read off the coefficients. Write that parallelism with a scalar, substitute into the equation of the plane, and check that you land on the same point as before.)     Blank box in three rows: the normal vector with the parallelism condition on the segment, the substitution into the equation of the plane, and the resulting point and distance.    The two solutions are more closely related than they look. (Write at the closest point in terms of , and in terms of . Then say in one sentence what the Lagrange condition is asserting geometrically.)     Blank box for writing the two gradients at the closest point in geometric terms and stating what the collinearity condition means there.       Minimizing the Cost of a Box   Minimizing the cost of a box   A jewelry box is to be constructed of material that costs $1 per square inch for the bottom, $2 per square inch for the sides, and $5 per square inch for the top. If the total volume is to be , what dimensions will minimize the total cost of construction?   The box with dimensions , , : bottom and top of area , and sides of areas and .   A rectangular box with its edges labeled x, y and z.  A rectangular box drawn in three dimensions, with the horizontal edges of the base labeled x and y and the vertical edge labeled z. On the web page the box can be turned by dragging it.        Solution. (Write the total cost of the six faces as  the bottom and the top both have area but carry different prices and the volume requirement as . Set up the Lagrange system; multiplying its three equations by , , respectively makes every right-hand side , so the left-hand sides can be compared in pairs. Finish with the constraint and report the three dimensions.)     Blank box in four rows: the total cost function together with the volume constraint, the three equations of the Lagrange system, the relations obtained by comparing them in pairs, and the substitution into the constraint with the resulting dimensions.     "
},
{
  "id": "thm-skel-lagrange-three-variables",
  "level": "2",
  "url": "subsec-skel-lagrange-three-variables.html#thm-skel-lagrange-three-variables",
  "type": "Theorem",
  "number": "4.8.22",
  "title": "The Method of Lagrange Multipliers in Three Variables.",
  "body": " The Method of Lagrange Multipliers in Three Variables   Let and be differentiable functions. To find the local maximum and minimum values of subject to the constraint , find the values of , , , and that simultaneously satisfy the equations    "
},
{
  "id": "ex-skel-lagrange-distance",
  "level": "2",
  "url": "subsec-skel-lagrange-three-variables.html#ex-skel-lagrange-distance",
  "type": "Example",
  "number": "4.8.23",
  "title": "Shortest Distance to a Plane, Revisited.",
  "body": " Shortest Distance to a Plane, Revisited   Find the shortest distance from the point to the plane .   Solution. (Minimize the square of the distance rather than the distance itself, and say why that is legitimate. Write the plane as , take both gradients, and solve the three component equations for , and in terms of ; the constraint then pins down in one line. Report the closest point and the distance.)     Blank box in four rows: the function to minimize together with the constraint function, the two gradients, the coordinates in terms of the multiplier followed by the value of the multiplier, and the closest point with the resulting distance.     "
},
{
  "id": "fig-skel-lagrange-plane-prefigure",
  "level": "2",
  "url": "subsec-skel-lagrange-three-variables.html#fig-skel-lagrange-plane-prefigure",
  "type": "Figure",
  "number": "4.8.24",
  "title": "",
  "body": " A schematic, edge-on view of the plane and the point . The shortest segment from to the plane is along the normal vector ; the dashed segments, which reach the plane in any other direction, are longer.              P_0(1,0,-2)    P\\left(\\frac{11}{6},\\frac{5}{3},-\\frac{7}{6}\\right)    x+2y+z=4    d=\\frac{5}{6}\\sqrt{6}    \\mathbf n=\\hat{\\imath}+2\\,\\hat{\\jmath}+\\hat{k}                  "
},
{
  "id": "exer-skel-jewelry-box",
  "level": "2",
  "url": "subsec-skel-lagrange-three-variables.html#exer-skel-jewelry-box",
  "type": "Checkpoint",
  "number": "4.8.25",
  "title": "Minimizing the cost of a box.",
  "body": " Minimizing the cost of a box   A jewelry box is to be constructed of material that costs $1 per square inch for the bottom, $2 per square inch for the sides, and $5 per square inch for the top. If the total volume is to be , what dimensions will minimize the total cost of construction?   The box with dimensions , , : bottom and top of area , and sides of areas and .   A rectangular box with its edges labeled x, y and z.  A rectangular box drawn in three dimensions, with the horizontal edges of the base labeled x and y and the vertical edge labeled z. On the web page the box can be turned by dragging it.      "
},
{
  "id": "subsec-skel-lagrange-functions-n-variables",
  "level": "1",
  "url": "subsec-skel-lagrange-functions-n-variables.html",
  "type": "Subsection",
  "number": "4.8.4",
  "title": "*Functions of <span class=\"process-math\">\\(n\\)<\/span> Variables",
  "body": " *Functions of Variables    The Method in Variables  Nothing in the reasoning behind depended on the inputs being two or three numbers. The constraint still describes a set of points on which we are allowed to move; is still perpendicular to that set; and at a constrained extremum still cannot be changing along any direction we are allowed to move in, so can have no component tangent to the constraint set. As before, the only way for a vector to be perpendicular to every allowed direction is for it to point along . So the method reads the same way for any number of variables.   The Method of Lagrange Multipliers in Variables   Let and be differentiable functions of the variables . To find the local maximum and minimum values of subject to the constraint , find the values of and that simultaneously satisfy the equations     Here the gradient has components, and likewise for . Reading one component at a time turns it into which together with is a system of equations in the unknowns . For and this is exactly and . The bookkeeping grows, but the strategy does not: eliminate , solve for the candidate points, and then compare the values of there.  One habit does need adjusting. In and the constraint curve was closed and bounded, so the Extreme Value Theorem guaranteed in advance that the absolute maximum and minimum existed and were among the candidate points. In variables a constraint set is often unbounded, and then no such guarantee comes for free: after solving the system we must argue separately that the point we found really is the extremum we are after. The example below does exactly that.     An Inequality Between Two Means  Our last application of the method is not an optimization problem at first sight: it is an inequality, valid for any number of positive numbers, which turns into a constrained optimization problem as soon as the right quantity is held fixed. For positive numbers , the harmonic mean and the geometric mean You are not expected to have met these averages before, and nothing later in the course depends on them. The arithmetic mean  is the ordinary average. The geometric mean  is the number that, repeated times, has the same product : for it is the side of a square with the same area as an -by- rectangle, and it is the right average for growth factors, since an investment that grows by factors in successive years grows in total as though it had grown by the constant factor each year. The harmonic mean  is the reciprocal of the average of the reciprocals, and it is the right average for rates: drive one mile at mph and the next at mph and your average speed over the two miles is the harmonic mean mph, not the arithmetic mean mph. are The example below proves that always, with equality exactly when all the numbers are the same. If you are curious about where these two averages come from, and about what the inequality amounts to for two numbers, where it can be both checked by hand and seen in a picture, read after the example; it is optional.   The Harmonic Mean Never Exceeds the Geometric Mean   Let and let be positive real numbers. Use the method of Lagrange multipliers to prove that that is, , with equality if and only if .  The difficulty is that both sides vary at once. The remedy is to hold the right-hand side still: depends on the numbers only through their product, so it is constant on each surface where that product is constant. Write for that product, fix a constant , and work on on which at every single point.   Proof. (Say why proving the claim on one such proves it for every list of positive numbers. Then turn maximize into a minimization: for a quantity you should name, and is positive, so the two problems have the same solution. State the constrained problem you are about to solve.)     Blank box in three rows: why working on a single constant product surface suffices, the quantity whose reciprocal gives the harmonic mean together with the reason maximizing one minimizes the other, and the statement of the constrained problem.     The minimum exists, and the method can find it. (Two ways of drifting to the edge of have to be ruled out: one coordinate going to , and one going to infinity remember that the product is pinned at , so the second drags another coordinate along with it. Show that grows without bound in both cases. Then compute , simplify each entry using , and check that it is never on .)     Blank box in two rows, one for the behavior of the sum of reciprocals near the two kinds of boundary and the conclusion that a minimum is attained, and one for the gradient of the constraint function on the surface with the reason it never vanishes.     Solving the system. (Apply to and . Differentiating with respect to leaves the product of all the other factors; multiplying the resulting equation through by restores the missing factor and leaves one spare copy of , so the whole product appears. Note what would say, rule it out, and then solve for . The answer does not depend on  that is the point so use the constraint to pin down the common value.)     Blank box in four rows: the k th component equation of the multiplier condition, the same equation cleared of fractions, the argument ruling out a zero multiplier together with the solution for each coordinate, and the single Lagrange point on the surface.     Finishing. (Evaluate at that point and turn it into a value of ; compare with . Then explain why every other point of gives a strictly larger , and so a strictly smaller  there is only one Lagrange point. Finally, say which an arbitrary list of positive numbers lies on, and read off together with its equality case.)     Blank box in three rows: the values of the sum of reciprocals and of the harmonic mean at the Lagrange point, the reason every other point of the surface gives a strict inequality, and the final statement of the claim with its equality case.      One last observation costs nothing and doubles the yield. (Apply not to the numbers themselves but to their reciprocals . Work out what the harmonic mean and the geometric mean of the are in terms of the arithmetic mean and the geometric mean of the , then invert the resulting inequality both sides are positive, so the direction flips.)     Blank box in two rows, one for the harmonic and geometric means of the reciprocals expressed through the means of the original numbers, and one for the inequality that follows.     The Three Means  Applying to the reciprocals gives the celebrated inequality between the geometric and arithmetic means, again with equality exactly when all the are equal. Together with the example this establishes the full chain for any number of positive numbers the general form of what shows for two.    For the Curious: the Two-Variable Case and a Picture  This remark is optional, and nothing later in the course depends on it. It is here for the reader curious about what the inequality just proved actually says. For two numbers it can be checked with nothing but algebra and, better, read off a single picture, along with the arithmetic mean for good measure.  For no calculus is needed at all. Write the two positive numbers as and . Then and since and we may multiply and divide freely without reversing the inequality: where the third line divides through by , using . The last line is true for every choice of and , and it is an equality exactly when , that is, when .  The third line of that chain is worth a second look. It says , so for two numbers the statement is the very same statement as , where is the arithmetic mean. The two-variable case therefore carries the whole chain on its own, without any appeal to .  All three means can be read off a single picture, and the geometric mean is the interesting one. It comes from a fact about right triangles: the altitude drawn from the right angle to the hypotenuse is the geometric mean of the two pieces into which it cuts the hypotenuse. In the right angle is at , the altitude has length , and it splits the hypotenuse into pieces of lengths and . The two small triangles and are both similar to the whole triangle , hence to each other, so matching the short leg of one against the long leg of the other gives   Now lay the two lengths and end to end and draw the semicircle having the resulting segment as its diameter, as in . The radius is , drawn vertically at the center . Any triangle inscribed in a semicircle has a right angle at the point on the arc, so the vertical segment erected where meets is precisely the altitude of : its length is . Finally drop a perpendicular from to the radius , meeting it at . Applying a second time, now to the right triangle with its right angle at , gives , so The chain is now visible rather than computed: because a leg of the right triangle cannot exceed its hypotenuse, and for the same reason in the right triangle . Both become equalities exactly when coincides with , that is, when .    The altitude from the right angle of a right triangle is the geometric mean of the two pieces of the hypotenuse. Here the right angle is at , the altitude has length , and it cuts the hypotenuse into pieces of lengths and ; the similar triangles and give .     A=(0,0)  B=(5,0)  C=(4,2)  D=(4,0)         A  B  C  D   a    b    h=\\sqrt{ab}                     The three means of and in one picture. The semicircle has the segment of length as its diameter, so its radius is the arithmetic mean , drawn in red at the center . The vertical segment erected where meets is the altitude of the inscribed right triangle, so its length is the geometric mean , drawn in blue. The perpendicular from to the radius cuts off the piece , whose length is the harmonic mean , drawn in purple. Since a leg of a right triangle is never longer than its hypotenuse, .     P=(0,0)  Q=(5,0)  O=(2.5,0)  D=(4,0)  C=(4,2)  M=(3.04,0.72)  T=(2.5,2.5)                    C  M   O    D    a    b    A    G    H                        "
},
{
  "id": "thm-skel-lagrange-n-variables",
  "level": "2",
  "url": "subsec-skel-lagrange-functions-n-variables.html#thm-skel-lagrange-n-variables",
  "type": "Theorem",
  "number": "4.8.27",
  "title": "The Method of Lagrange Multipliers in <span class=\"process-math\">\\(n\\)<\/span> Variables.",
  "body": " The Method of Lagrange Multipliers in Variables   Let and be differentiable functions of the variables . To find the local maximum and minimum values of subject to the constraint , find the values of and that simultaneously satisfy the equations    "
},
{
  "id": "subsubsec-skel-lagrange-hm-gm-2",
  "level": "2",
  "url": "subsec-skel-lagrange-functions-n-variables.html#subsubsec-skel-lagrange-hm-gm-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "harmonic mean geometric mean arithmetic mean geometric mean harmonic mean "
},
{
  "id": "ex-skel-lagrange-hm-gm",
  "level": "2",
  "url": "subsec-skel-lagrange-functions-n-variables.html#ex-skel-lagrange-hm-gm",
  "type": "Example",
  "number": "4.8.28",
  "title": "The Harmonic Mean Never Exceeds the Geometric Mean.",
  "body": " The Harmonic Mean Never Exceeds the Geometric Mean   Let and let be positive real numbers. Use the method of Lagrange multipliers to prove that that is, , with equality if and only if .  The difficulty is that both sides vary at once. The remedy is to hold the right-hand side still: depends on the numbers only through their product, so it is constant on each surface where that product is constant. Write for that product, fix a constant , and work on on which at every single point.   Proof. (Say why proving the claim on one such proves it for every list of positive numbers. Then turn maximize into a minimization: for a quantity you should name, and is positive, so the two problems have the same solution. State the constrained problem you are about to solve.)     Blank box in three rows: why working on a single constant product surface suffices, the quantity whose reciprocal gives the harmonic mean together with the reason maximizing one minimizes the other, and the statement of the constrained problem.     The minimum exists, and the method can find it. (Two ways of drifting to the edge of have to be ruled out: one coordinate going to , and one going to infinity remember that the product is pinned at , so the second drags another coordinate along with it. Show that grows without bound in both cases. Then compute , simplify each entry using , and check that it is never on .)     Blank box in two rows, one for the behavior of the sum of reciprocals near the two kinds of boundary and the conclusion that a minimum is attained, and one for the gradient of the constraint function on the surface with the reason it never vanishes.     Solving the system. (Apply to and . Differentiating with respect to leaves the product of all the other factors; multiplying the resulting equation through by restores the missing factor and leaves one spare copy of , so the whole product appears. Note what would say, rule it out, and then solve for . The answer does not depend on  that is the point so use the constraint to pin down the common value.)     Blank box in four rows: the k th component equation of the multiplier condition, the same equation cleared of fractions, the argument ruling out a zero multiplier together with the solution for each coordinate, and the single Lagrange point on the surface.     Finishing. (Evaluate at that point and turn it into a value of ; compare with . Then explain why every other point of gives a strictly larger , and so a strictly smaller  there is only one Lagrange point. Finally, say which an arbitrary list of positive numbers lies on, and read off together with its equality case.)     Blank box in three rows: the values of the sum of reciprocals and of the harmonic mean at the Lagrange point, the reason every other point of the surface gives a strict inequality, and the final statement of the claim with its equality case.     "
},
{
  "id": "remark-skel-hm-gm-two-variables",
  "level": "2",
  "url": "subsec-skel-lagrange-functions-n-variables.html#remark-skel-hm-gm-two-variables",
  "type": "Remark",
  "number": "4.8.29",
  "title": "For the Curious: the Two-Variable Case and a Picture.",
  "body": " For the Curious: the Two-Variable Case and a Picture  This remark is optional, and nothing later in the course depends on it. It is here for the reader curious about what the inequality just proved actually says. For two numbers it can be checked with nothing but algebra and, better, read off a single picture, along with the arithmetic mean for good measure.  For no calculus is needed at all. Write the two positive numbers as and . Then and since and we may multiply and divide freely without reversing the inequality: where the third line divides through by , using . The last line is true for every choice of and , and it is an equality exactly when , that is, when .  The third line of that chain is worth a second look. It says , so for two numbers the statement is the very same statement as , where is the arithmetic mean. The two-variable case therefore carries the whole chain on its own, without any appeal to .  All three means can be read off a single picture, and the geometric mean is the interesting one. It comes from a fact about right triangles: the altitude drawn from the right angle to the hypotenuse is the geometric mean of the two pieces into which it cuts the hypotenuse. In the right angle is at , the altitude has length , and it splits the hypotenuse into pieces of lengths and . The two small triangles and are both similar to the whole triangle , hence to each other, so matching the short leg of one against the long leg of the other gives   Now lay the two lengths and end to end and draw the semicircle having the resulting segment as its diameter, as in . The radius is , drawn vertically at the center . Any triangle inscribed in a semicircle has a right angle at the point on the arc, so the vertical segment erected where meets is precisely the altitude of : its length is . Finally drop a perpendicular from to the radius , meeting it at . Applying a second time, now to the right triangle with its right angle at , gives , so The chain is now visible rather than computed: because a leg of the right triangle cannot exceed its hypotenuse, and for the same reason in the right triangle . Both become equalities exactly when coincides with , that is, when .  "
},
{
  "id": "fig-skel-hm-gm-altitude",
  "level": "2",
  "url": "subsec-skel-lagrange-functions-n-variables.html#fig-skel-hm-gm-altitude",
  "type": "Figure",
  "number": "4.8.30",
  "title": "",
  "body": " The altitude from the right angle of a right triangle is the geometric mean of the two pieces of the hypotenuse. Here the right angle is at , the altitude has length , and it cuts the hypotenuse into pieces of lengths and ; the similar triangles and give .     A=(0,0)  B=(5,0)  C=(4,2)  D=(4,0)         A  B  C  D   a    b    h=\\sqrt{ab}                   "
},
{
  "id": "fig-skel-hm-gm-semicircle",
  "level": "2",
  "url": "subsec-skel-lagrange-functions-n-variables.html#fig-skel-hm-gm-semicircle",
  "type": "Figure",
  "number": "4.8.31",
  "title": "",
  "body": " The three means of and in one picture. The semicircle has the segment of length as its diameter, so its radius is the arithmetic mean , drawn in red at the center . The vertical segment erected where meets is the altitude of the inscribed right triangle, so its length is the geometric mean , drawn in blue. The perpendicular from to the radius cuts off the piece , whose length is the harmonic mean , drawn in purple. Since a leg of a right triangle is never longer than its hypotenuse, .     P=(0,0)  Q=(5,0)  O=(2.5,0)  D=(4,0)  C=(4,2)  M=(3.04,0.72)  T=(2.5,2.5)                    C  M   O    D    a    b    A    G    H                      "
},
{
  "id": "worksheet-assignment-1",
  "level": "1",
  "url": "worksheet-assignment-1.html",
  "type": "Worksheet",
  "number": "5.1",
  "title": "Assignment 1",
  "body": " Assignment 1   These problems exercise the hyperbolic identities, the derivatives of the hyperbolic functions and the inverse hyperbolic functions. If you would like to review the material first, see .     Show that , for all real numbers .    We write both terms over the common denominator and use the identity , i.e. : Note that this is valid for every real , since and so the denominator is never zero.      Compute .    We use with , so . Hence       Simplify .    Using the definition together with and ,       Solve the equation for .    We first replace the hyperbolic functions by their definitions:   Multiplying through by and writing turns this into a quadratic equation:   Since is positive, the root is impossible, and only survives. Therefore       Following the method of , show that the inverse hyperbolic tangent is given by     Unlike , the function is increasing on all of , so no restriction of its domain is needed. Set and solve for . Multiplying the numerator and the denominator by gives   Writing and clearing the denominator,   Therefore , and taking the natural logarithm gives . Interchanging the names of the two variables, so that is the inverse function, The range of is the interval , which is exactly the set of for which is positive, so this is the domain of .      Use the substitution to calculate and then use to write your answer with a logarithm. Hint:  , and .    With we have , and the denominator collapses by the identity in the hint:   Since means , and using to rewrite the inverse function, This agrees with the answer obtained by partial fractions, since .    "
},
{
  "id": "rw22-1",
  "level": "2",
  "url": "worksheet-assignment-1.html#rw22-1",
  "type": "Worksheet Exercise",
  "number": "5.1.1",
  "title": "",
  "body": "  Show that , for all real numbers .    We write both terms over the common denominator and use the identity , i.e. : Note that this is valid for every real , since and so the denominator is never zero.   "
},
{
  "id": "pp-1",
  "level": "2",
  "url": "worksheet-assignment-1.html#pp-1",
  "type": "Worksheet Exercise",
  "number": "5.1.2",
  "title": "",
  "body": "  Compute .    We use with , so . Hence    "
},
{
  "id": "pp-2",
  "level": "2",
  "url": "worksheet-assignment-1.html#pp-2",
  "type": "Worksheet Exercise",
  "number": "5.1.3",
  "title": "",
  "body": "  Simplify .    Using the definition together with and ,    "
},
{
  "id": "ex-hyp-solve-equation",
  "level": "2",
  "url": "worksheet-assignment-1.html#ex-hyp-solve-equation",
  "type": "Worksheet Exercise",
  "number": "5.1.4",
  "title": "",
  "body": "  Solve the equation for .    We first replace the hyperbolic functions by their definitions:   Multiplying through by and writing turns this into a quadratic equation:   Since is positive, the root is impossible, and only survives. Therefore    "
},
{
  "id": "ex-hyp-arctanh",
  "level": "2",
  "url": "worksheet-assignment-1.html#ex-hyp-arctanh",
  "type": "Worksheet Exercise",
  "number": "5.1.5",
  "title": "",
  "body": "  Following the method of , show that the inverse hyperbolic tangent is given by     Unlike , the function is increasing on all of , so no restriction of its domain is needed. Set and solve for . Multiplying the numerator and the denominator by gives   Writing and clearing the denominator,   Therefore , and taking the natural logarithm gives . Interchanging the names of the two variables, so that is the inverse function, The range of is the interval , which is exactly the set of for which is positive, so this is the domain of .   "
},
{
  "id": "ex-hyp-arctanh-integral",
  "level": "2",
  "url": "worksheet-assignment-1.html#ex-hyp-arctanh-integral",
  "type": "Worksheet Exercise",
  "number": "5.1.6",
  "title": "",
  "body": "  Use the substitution to calculate and then use to write your answer with a logarithm. Hint:  , and .    With we have , and the denominator collapses by the identity in the hint:   Since means , and using to rewrite the inverse function, This agrees with the answer obtained by partial fractions, since .   "
},
{
  "id": "worksheet-assignment-2",
  "level": "1",
  "url": "worksheet-assignment-2.html",
  "type": "Worksheet",
  "number": "5.2",
  "title": "Assignment 2",
  "body": " Assignment 2   These problems work with sequences, finite sums and geometric series, ask whether a series converges and what it sums to, and then use the Maclaurin series of the standard functions to recognise a sum. If you would like to review the material first, see and .     The terms of a geometric series satisfy where denotes the th term. Find .    Using , Dividing the two equations,   Substituting back, Since , we have , and therefore       What is the sum of all multiples of 7 or 11 less than 1000?    Note that we need to subtract the multiples of , since they have been added twice:   Using : where we used and .      What can we conclude by applying the th term test in the following series?                                  Evaluate the following sums or show that they diverge.                                  We use partial fractions: Setting gives , so ; setting gives , so ; and setting gives , so . Hence     This is a geometric series with and :      , so by the th Term Test the series diverges.    Let . Then Hence , so by the th Term Test the series diverges.     where the terms for and need to be subtracted.         Answer questions A and B below for the following infinite series:    Does the th-term test apply? Remember to fully justify your answer.    Evaluate the series or show that it diverges.          We compute the limit of the terms: Hence the th-term test does not apply: since the limit of the terms is , the test is inconclusive.    The series telescopes. The partial sum is and therefore          Express as a rational number, i.e. in the form , where and are positive integers with no common factors.    We write the repeating decimal as a geometric series: Using the geometric series with and , Hence and .      Find the sum of the convergent series .    Recall . With , so the sum is .      Find the sum of the series .    The Maclaurin series of the exponential function is Setting gives       Find the sum of the series     The general term is starting at . Let us check the first few: at we get ; at we get ; at we get . These match, so the series is   Now pull out one factor of , which does not depend on :   The remaining series is the Maclaurin series evaluated at , which converges for every . Therefore     "
},
{
  "id": "rev-ser-10",
  "level": "2",
  "url": "worksheet-assignment-2.html#rev-ser-10",
  "type": "Worksheet Exercise",
  "number": "5.2.1",
  "title": "",
  "body": "  The terms of a geometric series satisfy where denotes the th term. Find .    Using , Dividing the two equations,   Substituting back, Since , we have , and therefore    "
},
{
  "id": "rev-ser-2",
  "level": "2",
  "url": "worksheet-assignment-2.html#rev-ser-2",
  "type": "Worksheet Exercise",
  "number": "5.2.2",
  "title": "",
  "body": "  What is the sum of all multiples of 7 or 11 less than 1000?    Note that we need to subtract the multiples of , since they have been added twice:   Using : where we used and .   "
},
{
  "id": "asgn2-nth-term-test",
  "level": "2",
  "url": "worksheet-assignment-2.html#asgn2-nth-term-test",
  "type": "Worksheet Exercise",
  "number": "5.2.3",
  "title": "",
  "body": "  What can we conclude by applying the th term test in the following series?                               "
},
{
  "id": "asgn2-evaluate-sums",
  "level": "2",
  "url": "worksheet-assignment-2.html#asgn2-evaluate-sums",
  "type": "Worksheet Exercise",
  "number": "5.2.4",
  "title": "",
  "body": "  Evaluate the following sums or show that they diverge.                                  We use partial fractions: Setting gives , so ; setting gives , so ; and setting gives , so . Hence     This is a geometric series with and :      , so by the th Term Test the series diverges.    Let . Then Hence , so by the th Term Test the series diverges.     where the terms for and need to be subtracted.      "
},
{
  "id": "rw23-1",
  "level": "2",
  "url": "worksheet-assignment-2.html#rw23-1",
  "type": "Worksheet Exercise",
  "number": "5.2.5",
  "title": "",
  "body": "  Answer questions A and B below for the following infinite series:    Does the th-term test apply? Remember to fully justify your answer.    Evaluate the series or show that it diverges.          We compute the limit of the terms: Hence the th-term test does not apply: since the limit of the terms is , the test is inconclusive.    The series telescopes. The partial sum is and therefore       "
},
{
  "id": "rw21-4",
  "level": "2",
  "url": "worksheet-assignment-2.html#rw21-4",
  "type": "Worksheet Exercise",
  "number": "5.2.6",
  "title": "",
  "body": "  Express as a rational number, i.e. in the form , where and are positive integers with no common factors.    We write the repeating decimal as a geometric series: Using the geometric series with and , Hence and .   "
},
{
  "id": "asgn2-cos-series-sum",
  "level": "2",
  "url": "worksheet-assignment-2.html#asgn2-cos-series-sum",
  "type": "Worksheet Exercise",
  "number": "5.2.7",
  "title": "",
  "body": "  Find the sum of the convergent series .    Recall . With , so the sum is .   "
},
{
  "id": "pp-3",
  "level": "2",
  "url": "worksheet-assignment-2.html#pp-3",
  "type": "Worksheet Exercise",
  "number": "5.2.8",
  "title": "",
  "body": "  Find the sum of the series .    The Maclaurin series of the exponential function is Setting gives    "
},
{
  "id": "m1-1",
  "level": "2",
  "url": "worksheet-assignment-2.html#m1-1",
  "type": "Worksheet Exercise",
  "number": "5.2.9",
  "title": "",
  "body": "  Find the sum of the series     The general term is starting at . Let us check the first few: at we get ; at we get ; at we get . These match, so the series is   Now pull out one factor of , which does not depend on :   The remaining series is the Maclaurin series evaluated at , which converges for every . Therefore    "
},
{
  "id": "worksheet-assignment-3",
  "level": "1",
  "url": "worksheet-assignment-3.html",
  "type": "Worksheet",
  "number": "5.3",
  "title": "Assignment 3",
  "body": " Assignment 3   These problems bound the error in a Taylor approximation with the Remainder Theorem and use Taylor series to compute limits and integrals. Problems marked with a star ( ) are for the interested reader: they do not need to be handed in and will not be examined. If you would like to review the material first, see .     For approximately what values of can we replace by with an error of magnitude no greater than ?    Here , and the cubic is . But the Maclaurin series of has no term, so the same polynomial is also the fourth order Taylor polynomial: We should therefore take , not : both choices describe the very same approximation, but the remainder is one order smaller than and so gives the sharper estimate.  The derivatives of are and therefore , so we can take .  By the Remainder Theorem with , which gives See .  For comparison, stopping at would have given , a needlessly small interval for exactly the same polynomial.   The function and the cubic . Between the dashed lines the two graphs differ by at most .     f(t) = (t, sin(t))  p(t) = (t, t - t^3\/6)         y=\\sin x    y=x-\\frac{x^3}{6}    -0.863    0.863                    Use the remainder estimation theorem to estimate the maximum error when approximating by on the interval .    From the remainder theorem, we know that   Also, since , we have and hence :   We know that , hence Hence, an estimate for the upper bound of the error is . See .   The function and on the interval , marked by the dashed lines.     f(t) = (t, exp(t))  p(t) = (t, 1 + t + t^2\/2)         y=e^{x}    y=1+x+\\tfrac{x^2}{2}    -\\frac56    \\frac56                    Consider the function .   Find the second order Taylor polynomial centered at 0.    Estimate the maximum error when approximating with the second order Taylor polynomial centered at 0, on the interval .          We compute the derivatives at 0: Hence i.e. .    We have and . Note that is negative, which means is a decreasing function, hence at the value is maximized, i.e., Also and therefore This means that the error in estimating for by is definitely smaller than . See .      The function and . On the interval , marked by the dashed lines, the two graphs are nearly identical.     f(t) = (t, log(1 + 2*t))  p(t) = (t, 2*t - 2*t^2)         y=\\ln(1+2x)    y=2x-2x^2    -0.25    0.25                    Let Find the exact value of .    First we identify . Its general term is , so This is exactly what you get by differentiating the geometric series term by term: So for . Since , the whole interval of integration lies inside the interval of convergence.  Now we integrate. An antiderivative of is , so       Evaluate as an infinite series. Give the first three nonzero terms.    The integrand has no elementary antiderivative, so expand it as a series first. Starting from , subtracting kills the constant term, so every surviving power of is even and at least . Dividing by therefore leaves an honest power series:   Integrating term by term,       Use Taylor series to evaluate     The quotient has the indeterminate form . Replace the numerator and the denominator by their Maclaurin series. Putting in place of in , and from ,   Both vanish to exactly second order, so cancel the common factor of  legitimate, since the limit never uses the value at itself: Each remaining series is continuous at with a nonzero value there, so only the two leading coefficients matter.      Show that (The integrand is continuous on . As we have , so the integrand tends to ; as we have . So the integrand is bounded and the integral exists. Its antiderivative is not elementary.)    Two facts from Calculus II, both proved by integration by parts For : , and for integration by parts with and gives , since as ; by induction . For : , and for integration by parts with and , so and , gives . The bracket vanishes at because , and at because (by L'Hôpital's rule). By induction, . : for every integer , Either substitute and use , or expand as a series in and integrate term by term with .     Solution 1 (substitution). Let , so and . As runs from to , runs from to . Since , Therefore by .   Solution 2 (directly with series). Substituting into the series , Integrating term by term and using with (so ),    Justification. With , the Remainder Estimation Theorem gives , exactly as in . Replacing by , Integrating over with , , bounds the error after terms by so the partial sums converge to the integral, and the integral equals .    "
},
{
  "id": "rev-ser-6",
  "level": "2",
  "url": "worksheet-assignment-3.html#rev-ser-6",
  "type": "Worksheet Exercise",
  "number": "5.3.1",
  "title": "",
  "body": "  For approximately what values of can we replace by with an error of magnitude no greater than ?    Here , and the cubic is . But the Maclaurin series of has no term, so the same polynomial is also the fourth order Taylor polynomial: We should therefore take , not : both choices describe the very same approximation, but the remainder is one order smaller than and so gives the sharper estimate.  The derivatives of are and therefore , so we can take .  By the Remainder Theorem with , which gives See .  For comparison, stopping at would have given , a needlessly small interval for exactly the same polynomial.   The function and the cubic . Between the dashed lines the two graphs differ by at most .     f(t) = (t, sin(t))  p(t) = (t, t - t^3\/6)         y=\\sin x    y=x-\\frac{x^3}{6}    -0.863    0.863                 "
},
{
  "id": "rev-ser-7",
  "level": "2",
  "url": "worksheet-assignment-3.html#rev-ser-7",
  "type": "Worksheet Exercise",
  "number": "5.3.2",
  "title": "",
  "body": "  Use the remainder estimation theorem to estimate the maximum error when approximating by on the interval .    From the remainder theorem, we know that   Also, since , we have and hence :   We know that , hence Hence, an estimate for the upper bound of the error is . See .   The function and on the interval , marked by the dashed lines.     f(t) = (t, exp(t))  p(t) = (t, 1 + t + t^2\/2)         y=e^{x}    y=1+x+\\tfrac{x^2}{2}    -\\frac56    \\frac56                 "
},
{
  "id": "rev-ser-8",
  "level": "2",
  "url": "worksheet-assignment-3.html#rev-ser-8",
  "type": "Worksheet Exercise",
  "number": "5.3.3",
  "title": "",
  "body": "  Consider the function .   Find the second order Taylor polynomial centered at 0.    Estimate the maximum error when approximating with the second order Taylor polynomial centered at 0, on the interval .          We compute the derivatives at 0: Hence i.e. .    We have and . Note that is negative, which means is a decreasing function, hence at the value is maximized, i.e., Also and therefore This means that the error in estimating for by is definitely smaller than . See .      The function and . On the interval , marked by the dashed lines, the two graphs are nearly identical.     f(t) = (t, log(1 + 2*t))  p(t) = (t, 2*t - 2*t^2)         y=\\ln(1+2x)    y=2x-2x^2    -0.25    0.25                 "
},
{
  "id": "m1-4",
  "level": "2",
  "url": "worksheet-assignment-3.html#m1-4",
  "type": "Worksheet Exercise",
  "number": "5.3.4",
  "title": "",
  "body": "  Let Find the exact value of .    First we identify . Its general term is , so This is exactly what you get by differentiating the geometric series term by term: So for . Since , the whole interval of integration lies inside the interval of convergence.  Now we integrate. An antiderivative of is , so    "
},
{
  "id": "exer-integral-cos-over-x",
  "level": "2",
  "url": "worksheet-assignment-3.html#exer-integral-cos-over-x",
  "type": "Worksheet Exercise",
  "number": "5.3.5",
  "title": "",
  "body": "  Evaluate as an infinite series. Give the first three nonzero terms.    The integrand has no elementary antiderivative, so expand it as a series first. Starting from , subtracting kills the constant term, so every surviving power of is even and at least . Dividing by therefore leaves an honest power series:   Integrating term by term,    "
},
{
  "id": "exer-series-limit-cos2x",
  "level": "2",
  "url": "worksheet-assignment-3.html#exer-series-limit-cos2x",
  "type": "Worksheet Exercise",
  "number": "5.3.6",
  "title": "",
  "body": "  Use Taylor series to evaluate     The quotient has the indeterminate form . Replace the numerator and the denominator by their Maclaurin series. Putting in place of in , and from ,   Both vanish to exactly second order, so cancel the common factor of  legitimate, since the limit never uses the value at itself: Each remaining series is continuous at with a nonzero value there, so only the two leading coefficients matter.   "
},
{
  "id": "exer-integral-sin-ln",
  "level": "2",
  "url": "worksheet-assignment-3.html#exer-integral-sin-ln",
  "type": "Worksheet Exercise",
  "number": "5.3.7",
  "title": "",
  "body": "  Show that (The integrand is continuous on . As we have , so the integrand tends to ; as we have . So the integrand is bounded and the integral exists. Its antiderivative is not elementary.)    Two facts from Calculus II, both proved by integration by parts For : , and for integration by parts with and gives , since as ; by induction . For : , and for integration by parts with and , so and , gives . The bracket vanishes at because , and at because (by L'Hôpital's rule). By induction, . : for every integer , Either substitute and use , or expand as a series in and integrate term by term with .     Solution 1 (substitution). Let , so and . As runs from to , runs from to . Since , Therefore by .   Solution 2 (directly with series). Substituting into the series , Integrating term by term and using with (so ),    Justification. With , the Remainder Estimation Theorem gives , exactly as in . Replacing by , Integrating over with , , bounds the error after terms by so the partial sums converge to the integral, and the integral equals .   "
},
{
  "id": "worksheet-review-problems-1",
  "level": "1",
  "url": "worksheet-review-problems-1.html",
  "type": "Worksheet",
  "number": "5.4",
  "title": "Review Problems #1",
  "body": " Review Problems #1   These are the leftover problems from the first four topics of the course, collected here for review. They are not assigned, but they are fair game on an exam. Problems marked with a star ( ) are the exception: those are for the interested reader and will not be examined. The topics they cover, with links to the notes:            True or False   For any real number , we have .  Justify your answer fully: give a proof if the statement is true, or a counterexample if it is false.    First, Second, Comparing the two results gives .      If and are positive numbers that form 4 consecutive terms in a geometric sequence, find .    Since consecutive ratios in a geometric sequence are equal,   From the first equality,   From the equality of the first and third fractions,       Consider the sequence defined by and . Find a formula for and use it to compute .    We compute the first few terms: We notice that , , and , hence it seems that .  Let us verify by computing using : which confirms that when , then . Hence,       What can we conclude by applying the th term test to the series ?           Evaluate the following sums or show that they diverge.                                  This is a finite geometric sum. Using , which was proved when we first studied geometric sums,     Partial fractions give and setting gives , , while gives , . The sum telescopes:     Partial fractions (or direct observation) give so the sum telescopes:      , so by the th Term Test the series diverges.     where the subtracted terms correspond to , , and of the shifted series.         The government has decided to give a $1,000 tax rebate to each household in order to stimulate the economy. The government statistics say that each household will spend 80% of the rebate in goods and services. The businesses and individuals who benefited from that 80% will then spend 80% of what they received and so on. The result is called the multiplier effect. What is the total effect of the rebate on the economy?    The rounds of spending form a geometric series with and : The successive rounds of spending are shown in .   The multiplier effect. Each round of spending is 80% of the previous one, and the total of all the bars is dollars.                  1000    800    640    512    \\cdots    \\text{round of spending}                   Determine whether the series is convergent or divergent and if it is convergent calculate its sum.                   The series telescopes. The partial sum is Hence the series converges and     We split the series into two geometric series: Since , by the th term test we can conclude that the series diverges.         Determine whether the series converges, and if so find its sum:     Note that since . Indeed, setting and , Therefore, the series diverges by the th Term Test.      Consider the following series. Answer the following questions.    Find the values of for which the series converges.    Find the sum of the series for those values of .          We can write the series as a geometric series: which converges when : i.e. the series converges on the interval .    When , the geometric series with and gives         True or False   A geometric series converges if and only if .  Justify your answer fully: give a proof if the statement is true, or a counterexample if it is false.    As a counterexample consider , which clearly diverges even though . The correct condition is .      Consider the series . Does the series converge? If so, what is the result?    We first factor out so that the powers match: Splitting off the term so that the sum starts at ,   The remaining sum is a geometric series with and . Since , it converges and , so       Find the sum of all of the convergent series.                   The factor cycles through as , so only the odd contribute, with alternating signs. Writing , This is a geometric series with and , and , so     By the constant multiple rule, . The remaining series telescopes: since , Hence the sum is .        True or False   If we manage to find the maximum value of for in the interval between and , then we can find the exact error in the Taylor polynomial approximation.  Justify your answer fully: give a proof if the statement is true, or a counterexample if it is false.    The statement is incorrect. While finding the maximum value of allows us to find an upper bound for the error, it does not give the exact error.      For the following functions, give the Taylor series generated by the function at AND give the values of for which the Taylor series converges to the given function.                  Using the Taylor series you found for in part C, find , i.e. the 12th order derivative of at .          The derivatives of at cycle through , so only even powers survive and which converges to for all .    This is the geometric series with and : which converges to exactly when , i.e. for .    We start from , valid for all , and substitute : Multiplying by , which converges to for all .    In the Taylor series , the coefficient of is . From part C, the term with occurs when , i.e. , and its coefficient is . Equating the two,          Given .   Find the 2nd order Maclaurin polynomial for .    Use Taylor's Remainder Theorem to find an upper bound on the magnitude of the error if the 2nd order Maclaurin polynomial is used to approximate for .          We compute the derivatives at : Hence     By Taylor's Remainder Theorem, Here , so . For we have , and the fraction is largest when the denominator is smallest, i.e. at : Therefore, for ,          What function has Maclaurin series ?    Factoring out of every term, and the bracket is exactly the Maclaurin series of . Hence the function is          Use a third Taylor polynomial at to approximate .    Give an upper bound for the error in using this approximation.          Let and . Then Hence and evaluating at (so ),     By Taylor's Remainder Theorem, , where bounds on . Since and is decreasing, the largest value occurs at : Therefore          Use Taylor series to evaluate     Numerator and denominator both tend to , and each vanishes to third order, so l'Hôpital's rule would have to be applied three times. Replacing each by its Maclaurin series is quicker. From and , subtracting removes the leading term of each:   Both series begin with . The limit never sees itself, so we may cancel a factor of from top and bottom: Each of the two remaining series is a power series with a nonzero constant term, so it is continuous at and the limit is just that constant term. Only the leading coefficients matter: the answer is the ratio .    "
},
{
  "id": "rw23-9-b",
  "level": "2",
  "url": "worksheet-review-problems-1.html#rw23-9-b",
  "type": "Worksheet Exercise",
  "number": "5.4.1",
  "title": "True or False.",
  "body": " True or False   For any real number , we have .  Justify your answer fully: give a proof if the statement is true, or a counterexample if it is false.    First, Second, Comparing the two results gives .   "
},
{
  "id": "rev-ser-1",
  "level": "2",
  "url": "worksheet-review-problems-1.html#rev-ser-1",
  "type": "Worksheet Exercise",
  "number": "5.4.2",
  "title": "",
  "body": "  If and are positive numbers that form 4 consecutive terms in a geometric sequence, find .    Since consecutive ratios in a geometric sequence are equal,   From the first equality,   From the equality of the first and third fractions,    "
},
{
  "id": "rev-ser-9",
  "level": "2",
  "url": "worksheet-review-problems-1.html#rev-ser-9",
  "type": "Worksheet Exercise",
  "number": "5.4.3",
  "title": "",
  "body": "  Consider the sequence defined by and . Find a formula for and use it to compute .    We compute the first few terms: We notice that , , and , hence it seems that .  Let us verify by computing using : which confirms that when , then . Hence,    "
},
{
  "id": "rev-ser-4",
  "level": "2",
  "url": "worksheet-review-problems-1.html#rev-ser-4",
  "type": "Worksheet Exercise",
  "number": "5.4.4",
  "title": "",
  "body": "  What can we conclude by applying the th term test to the series ?        "
},
{
  "id": "rev-ser-5",
  "level": "2",
  "url": "worksheet-review-problems-1.html#rev-ser-5",
  "type": "Worksheet Exercise",
  "number": "5.4.5",
  "title": "",
  "body": "  Evaluate the following sums or show that they diverge.                                  This is a finite geometric sum. Using , which was proved when we first studied geometric sums,     Partial fractions give and setting gives , , while gives , . The sum telescopes:     Partial fractions (or direct observation) give so the sum telescopes:      , so by the th Term Test the series diverges.     where the subtracted terms correspond to , , and of the shifted series.      "
},
{
  "id": "rev-ser-3",
  "level": "2",
  "url": "worksheet-review-problems-1.html#rev-ser-3",
  "type": "Worksheet Exercise",
  "number": "5.4.6",
  "title": "",
  "body": "  The government has decided to give a $1,000 tax rebate to each household in order to stimulate the economy. The government statistics say that each household will spend 80% of the rebate in goods and services. The businesses and individuals who benefited from that 80% will then spend 80% of what they received and so on. The result is called the multiplier effect. What is the total effect of the rebate on the economy?    The rounds of spending form a geometric series with and : The successive rounds of spending are shown in .   The multiplier effect. Each round of spending is 80% of the previous one, and the total of all the bars is dollars.                  1000    800    640    512    \\cdots    \\text{round of spending}                "
},
{
  "id": "rs19-1",
  "level": "2",
  "url": "worksheet-review-problems-1.html#rs19-1",
  "type": "Worksheet Exercise",
  "number": "5.4.7",
  "title": "",
  "body": "  Determine whether the series is convergent or divergent and if it is convergent calculate its sum.                   The series telescopes. The partial sum is Hence the series converges and     We split the series into two geometric series: Since , by the th term test we can conclude that the series diverges.      "
},
{
  "id": "rw21-2",
  "level": "2",
  "url": "worksheet-review-problems-1.html#rw21-2",
  "type": "Worksheet Exercise",
  "number": "5.4.8",
  "title": "",
  "body": "  Determine whether the series converges, and if so find its sum:     Note that since . Indeed, setting and , Therefore, the series diverges by the th Term Test.   "
},
{
  "id": "rw21-3",
  "level": "2",
  "url": "worksheet-review-problems-1.html#rw21-3",
  "type": "Worksheet Exercise",
  "number": "5.4.9",
  "title": "",
  "body": "  Consider the following series. Answer the following questions.    Find the values of for which the series converges.    Find the sum of the series for those values of .          We can write the series as a geometric series: which converges when : i.e. the series converges on the interval .    When , the geometric series with and gives       "
},
{
  "id": "rf-8-b",
  "level": "2",
  "url": "worksheet-review-problems-1.html#rf-8-b",
  "type": "Worksheet Exercise",
  "number": "5.4.10",
  "title": "True or False.",
  "body": " True or False   A geometric series converges if and only if .  Justify your answer fully: give a proof if the statement is true, or a counterexample if it is false.    As a counterexample consider , which clearly diverges even though . The correct condition is .   "
},
{
  "id": "rw22-2",
  "level": "2",
  "url": "worksheet-review-problems-1.html#rw22-2",
  "type": "Worksheet Exercise",
  "number": "5.4.11",
  "title": "",
  "body": "  Consider the series . Does the series converge? If so, what is the result?    We first factor out so that the powers match: Splitting off the term so that the sum starts at ,   The remaining sum is a geometric series with and . Since , it converges and , so    "
},
{
  "id": "pp-4",
  "level": "2",
  "url": "worksheet-review-problems-1.html#pp-4",
  "type": "Worksheet Exercise",
  "number": "5.4.12",
  "title": "",
  "body": "  Find the sum of all of the convergent series.                   The factor cycles through as , so only the odd contribute, with alternating signs. Writing , This is a geometric series with and , and , so     By the constant multiple rule, . The remaining series telescopes: since , Hence the sum is .      "
},
{
  "id": "ex-tf-1",
  "level": "2",
  "url": "worksheet-review-problems-1.html#ex-tf-1",
  "type": "Worksheet Exercise",
  "number": "5.4.13",
  "title": "True or False.",
  "body": " True or False   If we manage to find the maximum value of for in the interval between and , then we can find the exact error in the Taylor polynomial approximation.  Justify your answer fully: give a proof if the statement is true, or a counterexample if it is false.    The statement is incorrect. While finding the maximum value of allows us to find an upper bound for the error, it does not give the exact error.   "
},
{
  "id": "rw17-1",
  "level": "2",
  "url": "worksheet-review-problems-1.html#rw17-1",
  "type": "Worksheet Exercise",
  "number": "5.4.14",
  "title": "",
  "body": "  For the following functions, give the Taylor series generated by the function at AND give the values of for which the Taylor series converges to the given function.                  Using the Taylor series you found for in part C, find , i.e. the 12th order derivative of at .          The derivatives of at cycle through , so only even powers survive and which converges to for all .    This is the geometric series with and : which converges to exactly when , i.e. for .    We start from , valid for all , and substitute : Multiplying by , which converges to for all .    In the Taylor series , the coefficient of is . From part C, the term with occurs when , i.e. , and its coefficient is . Equating the two,       "
},
{
  "id": "rw17-3",
  "level": "2",
  "url": "worksheet-review-problems-1.html#rw17-3",
  "type": "Worksheet Exercise",
  "number": "5.4.15",
  "title": "",
  "body": "  Given .   Find the 2nd order Maclaurin polynomial for .    Use Taylor's Remainder Theorem to find an upper bound on the magnitude of the error if the 2nd order Maclaurin polynomial is used to approximate for .          We compute the derivatives at : Hence     By Taylor's Remainder Theorem, Here , so . For we have , and the fraction is largest when the denominator is smallest, i.e. at : Therefore, for ,       "
},
{
  "id": "pp-5",
  "level": "2",
  "url": "worksheet-review-problems-1.html#pp-5",
  "type": "Worksheet Exercise",
  "number": "5.4.16",
  "title": "",
  "body": "  What function has Maclaurin series ?    Factoring out of every term, and the bracket is exactly the Maclaurin series of . Hence the function is    "
},
{
  "id": "pp-6",
  "level": "2",
  "url": "worksheet-review-problems-1.html#pp-6",
  "type": "Worksheet Exercise",
  "number": "5.4.17",
  "title": "",
  "body": "     Use a third Taylor polynomial at to approximate .    Give an upper bound for the error in using this approximation.          Let and . Then Hence and evaluating at (so ),     By Taylor's Remainder Theorem, , where bounds on . Since and is decreasing, the largest value occurs at : Therefore       "
},
{
  "id": "exer-series-limit-arctan",
  "level": "2",
  "url": "worksheet-review-problems-1.html#exer-series-limit-arctan",
  "type": "Worksheet Exercise",
  "number": "5.4.18",
  "title": "",
  "body": "  Use Taylor series to evaluate     Numerator and denominator both tend to , and each vanishes to third order, so l'Hôpital's rule would have to be applied three times. Replacing each by its Maclaurin series is quicker. From and , subtracting removes the leading term of each:   Both series begin with . The limit never sees itself, so we may cancel a factor of from top and bottom: Each of the two remaining series is a power series with a nonzero constant term, so it is continuous at and the limit is just that constant term. Only the leading coefficients matter: the answer is the ratio .   "
},
{
  "id": "worksheet-sample-past-exam-1",
  "level": "1",
  "url": "worksheet-sample-past-exam-1.html",
  "type": "Worksheet",
  "number": "5.5",
  "title": "Sample Past Exam 1",
  "body": " Sample Past Exam 1   A sample past exam, with worked solutions. It was a 65-minute, closed-book exam worth 20 points: no aids of their own (formula sheets, notes, phones, tablets, smart watches or similar) were permitted, and students were asked to write their work in a neat and organized format and to fully justify every step. The formula sheet at the end of this page will be the last page of the exam booklet on the day of the exam. Try the exam under the same conditions before you look at the solutions. The topics it covers, with links to the notes:             4 points   Answer parts (a) and (b) for the following infinite series:      Does the th-term test apply? Remember to fully justify your answer. (2 points)     so the th-term test does not apply: a limit of is inconclusive.      Evaluate the series or show that it diverges. (2 points)    The partial sums telescope: Hence        5 points   Consider the Taylor series for the function about .     Find , i.e. the Taylor polynomial of order 5. (2 points)     Therefore       Express the Taylor series for the function about in sigma notation. (1 point)           Assuming that , find an upper bound on the error in estimating using . (2 points)   Note: an answer in the form suffices.    Collect the ingredients of the Remainder Estimation Theorem:    , so .     , since for (the coefficient of is ).     .     , so for ,      Therefore which is the upper bound on the error.       4 points   Consider the series      For which values of does the series converge? (2 points)     is a geometric series with and . It converges when       Evaluate the series for the values that you found in part (a). (2 points)    Since we get        3 points   Compute the result of      The last sum is a geometric series with and , which converges to .      4 points   Find the result of the following series or show that the series diverges.      (2 points)    Add and subtract : The bracket is the Maclaurin series with . Hence the series equals        (2 points)     and is a geometric series with . Hence it diverges, since .       Formula Sheet   Taylor's Formula. If has derivatives of all orders in an open interval containing , then for each positive integer and for each in , where and is between and .   The Remainder Estimation Theorem. If there is a positive constant such that for all between and , inclusive, then the remainder term in Taylor's Theorem satisfies the inequality If this condition holds for every and the other conditions of Taylor's Theorem are satisfied by , then the series converges to .   Maclaurin series.     "
},
{
  "id": "spe1-q1",
  "level": "2",
  "url": "worksheet-sample-past-exam-1.html#spe1-q1",
  "type": "Worksheet Exercise",
  "number": "5.5.1",
  "title": "4 points.",
  "body": " 4 points   Answer parts (a) and (b) for the following infinite series:      Does the th-term test apply? Remember to fully justify your answer. (2 points)     so the th-term test does not apply: a limit of is inconclusive.      Evaluate the series or show that it diverges. (2 points)    The partial sums telescope: Hence     "
},
{
  "id": "spe1-q2",
  "level": "2",
  "url": "worksheet-sample-past-exam-1.html#spe1-q2",
  "type": "Worksheet Exercise",
  "number": "5.5.2",
  "title": "5 points.",
  "body": " 5 points   Consider the Taylor series for the function about .     Find , i.e. the Taylor polynomial of order 5. (2 points)     Therefore       Express the Taylor series for the function about in sigma notation. (1 point)           Assuming that , find an upper bound on the error in estimating using . (2 points)   Note: an answer in the form suffices.    Collect the ingredients of the Remainder Estimation Theorem:    , so .     , since for (the coefficient of is ).     .     , so for ,      Therefore which is the upper bound on the error.    "
},
{
  "id": "spe1-q3",
  "level": "2",
  "url": "worksheet-sample-past-exam-1.html#spe1-q3",
  "type": "Worksheet Exercise",
  "number": "5.5.3",
  "title": "4 points.",
  "body": " 4 points   Consider the series      For which values of does the series converge? (2 points)     is a geometric series with and . It converges when       Evaluate the series for the values that you found in part (a). (2 points)    Since we get     "
},
{
  "id": "spe1-q4",
  "level": "2",
  "url": "worksheet-sample-past-exam-1.html#spe1-q4",
  "type": "Worksheet Exercise",
  "number": "5.5.4",
  "title": "3 points.",
  "body": " 3 points   Compute the result of      The last sum is a geometric series with and , which converges to .   "
},
{
  "id": "spe1-q5",
  "level": "2",
  "url": "worksheet-sample-past-exam-1.html#spe1-q5",
  "type": "Worksheet Exercise",
  "number": "5.5.5",
  "title": "4 points.",
  "body": " 4 points   Find the result of the following series or show that the series diverges.      (2 points)    Add and subtract : The bracket is the Maclaurin series with . Hence the series equals        (2 points)     and is a geometric series with . Hence it diverges, since .    "
},
{
  "id": "worksheet-exam-1",
  "level": "1",
  "url": "worksheet-exam-1.html",
  "type": "Worksheet",
  "number": "5.6",
  "title": "Exam 1",
  "body": " Exam 1   Exam 1 of this quarter (Fall 2026), with solutions. These were the instructions on the exam:    You have 65 minutes . The exam has 5 problems and is worth 20 points .  This is a closed-book exam. No aids of your own are permitted: no formula sheets, notes, phones, tablets, smart watches, or similar. Calculators of any kind are not permitted.  Write your work in a neat and organized format and fully justify every step . An answer without supporting work may receive little or no credit.  Give exact answers. Decimal approximations are not required.  If you need more room, use the blank page at the end of the booklet and say so on the page of the problem.  The last page of the booklet is a formula sheet. It is reproduced at the end of this page.  Any violation of academic integrity, such as the use of AI, calculators, etc., may result in receiving an F and being reported to the Office of Student Life.    The topics it covers, with links to the notes:             4 points   The centerline of an arch is modeled by the curve where and are measured in meters. The ground is the line , and the arch is the part of the curve with .   The arch above the ground .     f(x) = 50 - 30*cosh(x\/30)     \\text{ground}                Find the height of the arch, that is, its maximum height above the ground. Justify why this is the maximum. (1 point)    Since for every real , with equality only at (the range of is and its minimum is at ), with equality exactly when . The arch is 20 m tall.      Find the width of the arch at ground level. (2 points)    The arch meets the ground where , that is, where . Put , so that : Multiplying by : So or , i.e. the arch meets the ground at . The width is       Find the slope of the arch where it meets the ground on the right. (1 point)     At the right base ,        4 points   For each series below, determine whether it converges or diverges. If it converges, find its sum. Remember to fully justify your answers.      (2 points)    Using the definition of , By the th Term Test, the series diverges .       (2 points)    Here Both and are geometric series with and , so they converge: Since both converge, the difference and constant multiple rules give that the series converges , and (The th Term Test is inconclusive here, since the terms tend to .)       3 points   A patient takes a 60 mg dose of a medication at the same time every day. By the time the next dose is taken, the body has eliminated three quarters of the medication, so exactly of the amount that was in the body just after a dose is still there when the next dose is taken. Let be the amount of medication (in mg) in the body just after the th dose, so that .     Find a formula for that does not contain a sum (no and no ). (2 points)    Just after each dose, the amount is plus a quarter of the amount just after the previous dose: . Hence This is the th partial sum of the geometric series with and , so (Check: and .)      What happens to in the long run? (1 point)    Since ,  mg . In the long run the amount in the body just after a dose levels off at (approaches, but never exceeds) mg. This is the sum of the series .       5 points   Let .     Find the Taylor polynomial of order 3 generated by at . (2 points)     Therefore       For each , let be the Taylor polynomial of order generated by at . Use the Remainder Estimation Theorem to find the smallest for which the theorem guarantees that the absolute value of the error in approximating by is no greater than for every in . (3 points)    The derivatives follow a pattern: for , so For in , the number lies between and , so and the largest value occurring at . Take . Since , the Remainder Estimation Theorem gives We need , that is, : The smallest such order is . (In fact really is not good enough: .)       4 points    Use Taylor series to evaluate (2 points)    From the Maclaurin series of and , Dividing numerator and denominator by ,        True or False? If and both diverge, then diverges. Justify your answer fully: give a proof if the statement is true, or a counterexample if it is false. (2 points)     False. Take and for every . Both and diverge by the th Term Test, since and (their partial sums are and ). But for every , so converges. The Sum Rule holds only when both series converge.       Formula Sheet   Geometric series. The sum of the first terms is The geometric series converges to if , i.e. and diverges if .   Taylor's Formula. If has derivatives of all orders in an open interval containing , then for each positive integer and for each in , where and is between and .   The Remainder Estimation Theorem. If there is a positive constant such that for all between and , inclusive, then the remainder term in Taylor's Theorem satisfies the inequality If this condition holds for every and the other conditions of Taylor's Theorem are satisfied by , then the series converges to .   Maclaurin series.       Answers at a glance    (a) m; (b) m; (c) .  (a) diverges (the terms tend to ); (b) converges to .  (a) mg; (b) mg.  (a) ; (b) .  (a) ; (b) False (for example, and ).     "
},
{
  "id": "ex1-p1",
  "level": "2",
  "url": "worksheet-exam-1.html#ex1-p1",
  "type": "Worksheet Exercise",
  "number": "5.6.1",
  "title": "4 points.",
  "body": " 4 points   The centerline of an arch is modeled by the curve where and are measured in meters. The ground is the line , and the arch is the part of the curve with .   The arch above the ground .     f(x) = 50 - 30*cosh(x\/30)     \\text{ground}                Find the height of the arch, that is, its maximum height above the ground. Justify why this is the maximum. (1 point)    Since for every real , with equality only at (the range of is and its minimum is at ), with equality exactly when . The arch is 20 m tall.      Find the width of the arch at ground level. (2 points)    The arch meets the ground where , that is, where . Put , so that : Multiplying by : So or , i.e. the arch meets the ground at . The width is       Find the slope of the arch where it meets the ground on the right. (1 point)     At the right base ,     "
},
{
  "id": "ex1-p2",
  "level": "2",
  "url": "worksheet-exam-1.html#ex1-p2",
  "type": "Worksheet Exercise",
  "number": "5.6.2",
  "title": "4 points.",
  "body": " 4 points   For each series below, determine whether it converges or diverges. If it converges, find its sum. Remember to fully justify your answers.      (2 points)    Using the definition of , By the th Term Test, the series diverges .       (2 points)    Here Both and are geometric series with and , so they converge: Since both converge, the difference and constant multiple rules give that the series converges , and (The th Term Test is inconclusive here, since the terms tend to .)    "
},
{
  "id": "ex1-p3",
  "level": "2",
  "url": "worksheet-exam-1.html#ex1-p3",
  "type": "Worksheet Exercise",
  "number": "5.6.3",
  "title": "3 points.",
  "body": " 3 points   A patient takes a 60 mg dose of a medication at the same time every day. By the time the next dose is taken, the body has eliminated three quarters of the medication, so exactly of the amount that was in the body just after a dose is still there when the next dose is taken. Let be the amount of medication (in mg) in the body just after the th dose, so that .     Find a formula for that does not contain a sum (no and no ). (2 points)    Just after each dose, the amount is plus a quarter of the amount just after the previous dose: . Hence This is the th partial sum of the geometric series with and , so (Check: and .)      What happens to in the long run? (1 point)    Since ,  mg . In the long run the amount in the body just after a dose levels off at (approaches, but never exceeds) mg. This is the sum of the series .    "
},
{
  "id": "ex1-p4",
  "level": "2",
  "url": "worksheet-exam-1.html#ex1-p4",
  "type": "Worksheet Exercise",
  "number": "5.6.4",
  "title": "5 points.",
  "body": " 5 points   Let .     Find the Taylor polynomial of order 3 generated by at . (2 points)     Therefore       For each , let be the Taylor polynomial of order generated by at . Use the Remainder Estimation Theorem to find the smallest for which the theorem guarantees that the absolute value of the error in approximating by is no greater than for every in . (3 points)    The derivatives follow a pattern: for , so For in , the number lies between and , so and the largest value occurring at . Take . Since , the Remainder Estimation Theorem gives We need , that is, : The smallest such order is . (In fact really is not good enough: .)    "
},
{
  "id": "ex1-p5",
  "level": "2",
  "url": "worksheet-exam-1.html#ex1-p5",
  "type": "Worksheet Exercise",
  "number": "5.6.5",
  "title": "4 points.",
  "body": " 4 points    Use Taylor series to evaluate (2 points)    From the Maclaurin series of and , Dividing numerator and denominator by ,        True or False? If and both diverge, then diverges. Justify your answer fully: give a proof if the statement is true, or a counterexample if it is false. (2 points)     False. Take and for every . Both and diverge by the th Term Test, since and (their partial sums are and ). But for every , so converges. The Sum Rule holds only when both series converge.    "
},
{
  "id": "worksheet-assignment-4",
  "level": "1",
  "url": "worksheet-assignment-4.html",
  "type": "Worksheet",
  "number": "5.7",
  "title": "Assignment 4",
  "body": " Assignment 4   These problems set up coordinates in space, describe regions and solids by equations and inequalities, and do algebra with vectors. If you would like to review the material first, see and .        Find an equation of the set of all points equidistant from the points and .    Describe the geometrical shape corresponding to the set.          We want to find all points that have the same distance from and . Squaring both distances (which is equivalent, since distances are non-negative) gives Expanding both sides, and collecting terms,     This is the equation of a plane. Its normal vector is , which is parallel to . Moreover, the midpoint of , satisfies the equation, since . Hence the set is the plane that passes through the midpoint of and is orthogonal to , i.e. the perpendicular bisector plane of the segment . See .      The set of points equidistant from and is the plane through the midpoint of perpendicular to .    Two points A and B are joined by a segment. A shaded rectangle representing a plane cuts the segment at right angles at its midpoint C, with a small right angle marker at C. The stretch of the segment that passes behind the plane is drawn dashed.          Describe the following regions and graphs.    ,      ,      ,      ,        The key is to notice whether the first condition is an inequality (a solid region) or an equation (a surface), and then what the second condition does to it.   The solid ball of radius centered at the origin, restricted to : the upper half of the solid ball , including the flat disk in the -plane.    Setting in the solid ball gives : the solid disk of radius centered at the origin, lying in the -plane.    The sphere of radius restricted to : the upper hemisphere (a surface only), together with the circle where it meets the -plane.    Setting on the sphere gives : the circle of radius centered at the origin in the -plane.         Consider the point .   What is its distance to the -plane?    What is its distance to the -axis?        (a) The -plane is the plane . The closest point of that plane to is obtained by simply setting the -coordinate to zero, giving . Hence the distance is In general the distance from to the -plane is .   (b) The -axis consists of the points . The closest such point to is the one with the same -coordinate, namely , so the distance is In general the distance from to the -axis is : we drop the coordinate along the axis and keep the other two. See .   The point , its distance to the -plane (measured horizontally, parallel to the -axis), and its distance to the -axis (measured perpendicular to that axis).    A three dimensional coordinate system with the point P at three, seven, negative five. A segment runs from P horizontally to the point zero, seven, negative five in the y z plane, and a second segment runs from P to the point zero, seven, zero on the y axis.         A Solid Bounded by a Hemisphere, a Plane, and a Cylinder   Consider the solid region bounded below by the hemisphere , above by the plane , and on the outside by the cylinder . Describe this solid.    Squaring gives , and the minus sign keeps only the points with : the surface is the lower half of the unit sphere centered at the origin, with its lowest point at . It reaches exactly on the circle , the same circle where the cylinder meets the -plane.  The solid consists of the points inside the cylinder that lie above the hemisphere and below the plane: At the center , this range for is the full interval . At the rim , it shrinks to . The part with is the solid cylinder , , and the part with is the solid lower half of the unit ball, , . The solid is therefore a can of radius and height with a hemispherical bowl attached beneath it along the unit disk in the -plane, like the rounded end of a test tube, shown in .   The solid bounded below by the hemisphere , above by the plane , and on the outside by the cylinder : a solid cylinder of height sitting on a solid half-ball, the two joined along the unit disk in the -plane.    A short solid cylinder whose bottom is closed off by a rounded bowl. The flat top of the cylinder lies in the plane z equals 1 and its side is the cylinder x squared plus y squared equals 1. Below the xy-plane the solid continues as the lower half of the unit sphere, reaching down to the point zero, zero, negative one, like the rounded end of a test tube.          Write each combination of vectors as a single vector. See .                    The quadrilateral with vertices , , , and , with its diagonals.                 P    Q    R    S                     By the triangle law, placing at the tip of ,     Since ,     Chaining the three vectors tip to tail,          Find a vector of length 3 pointing in the opposite direction from the vector .    The given vector has length , so the unit vector in its direction is . Multiplying by reverses the direction and gives length :       Let be the vector that goes from the point to the point . Find a vector of length that points in the same direction as .    The vector from to is obtained by subtracting the tail from the head:   Its length is   The unit vector in the direction of is therefore Scaling by gives a vector of length pointing the same way:      A parallelogram in space   Consider the four points    Show that is a parallelogram.    Find the point at which the two diagonals of meet.    Find the perimeter of .          A quadrilateral is a parallelogram exactly when one pair of opposite sides is given by the same vector, since equal vectors have both the same direction and the same length. Along the sides and , Since , these two sides are parallel and have equal length, so is a parallelogram. The other pair of sides matches as well: See .    The diagonals of a parallelogram bisect each other, so is the midpoint of . Using position vectors and , Travelling along the other diagonal instead, with , the same point, which confirms both the answer and part A. Hence .    Opposite sides have equal length, so the perimeter is , where The perimeter is therefore . Since , this parallelogram is not a rhombus.      The parallelogram , with drawn in blue and in magenta. The diagonals and cross at their common midpoint .    Three coordinate axes labelled x, y and z. Four points A, B, C and D in space are joined into a slanted parallelogram. The two sides from A to B and from D to C are drawn as blue arrows of the same length and direction, and the two sides from A to D and from B to C are drawn as magenta arrows, also equal to each other. The two diagonals, from A to C and from B to D, are dashed grey segments that cross at a marked red point M in the middle of the parallelogram.        "
},
{
  "id": "rw22-3",
  "level": "2",
  "url": "worksheet-assignment-4.html#rw22-3",
  "type": "Worksheet Exercise",
  "number": "5.7.1",
  "title": "",
  "body": "     Find an equation of the set of all points equidistant from the points and .    Describe the geometrical shape corresponding to the set.          We want to find all points that have the same distance from and . Squaring both distances (which is equivalent, since distances are non-negative) gives Expanding both sides, and collecting terms,     This is the equation of a plane. Its normal vector is , which is parallel to . Moreover, the midpoint of , satisfies the equation, since . Hence the set is the plane that passes through the midpoint of and is orthogonal to , i.e. the perpendicular bisector plane of the segment . See .      The set of points equidistant from and is the plane through the midpoint of perpendicular to .    Two points A and B are joined by a segment. A shaded rectangle representing a plane cuts the segment at right angles at its midpoint C, with a small right angle marker at C. The stretch of the segment that passes behind the plane is drawn dashed.       "
},
{
  "id": "pp-24",
  "level": "2",
  "url": "worksheet-assignment-4.html#pp-24",
  "type": "Worksheet Exercise",
  "number": "5.7.2",
  "title": "",
  "body": "  Describe the following regions and graphs.    ,      ,      ,      ,        The key is to notice whether the first condition is an inequality (a solid region) or an equation (a surface), and then what the second condition does to it.   The solid ball of radius centered at the origin, restricted to : the upper half of the solid ball , including the flat disk in the -plane.    Setting in the solid ball gives : the solid disk of radius centered at the origin, lying in the -plane.    The sphere of radius restricted to : the upper hemisphere (a surface only), together with the circle where it meets the -plane.    Setting on the sphere gives : the circle of radius centered at the origin in the -plane.      "
},
{
  "id": "m1-3",
  "level": "2",
  "url": "worksheet-assignment-4.html#m1-3",
  "type": "Worksheet Exercise",
  "number": "5.7.3",
  "title": "",
  "body": "  Consider the point .   What is its distance to the -plane?    What is its distance to the -axis?        (a) The -plane is the plane . The closest point of that plane to is obtained by simply setting the -coordinate to zero, giving . Hence the distance is In general the distance from to the -plane is .   (b) The -axis consists of the points . The closest such point to is the one with the same -coordinate, namely , so the distance is In general the distance from to the -axis is : we drop the coordinate along the axis and keep the other two. See .   The point , its distance to the -plane (measured horizontally, parallel to the -axis), and its distance to the -axis (measured perpendicular to that axis).    A three dimensional coordinate system with the point P at three, seven, negative five. A segment runs from P horizontally to the point zero, seven, negative five in the y z plane, and a second segment runs from P to the point zero, seven, zero on the y axis.       "
},
{
  "id": "ex-3d-nonconvex-solid",
  "level": "2",
  "url": "worksheet-assignment-4.html#ex-3d-nonconvex-solid",
  "type": "Worksheet Exercise",
  "number": "5.7.4",
  "title": "A Solid Bounded by a Hemisphere, a Plane, and a Cylinder.",
  "body": " A Solid Bounded by a Hemisphere, a Plane, and a Cylinder   Consider the solid region bounded below by the hemisphere , above by the plane , and on the outside by the cylinder . Describe this solid.    Squaring gives , and the minus sign keeps only the points with : the surface is the lower half of the unit sphere centered at the origin, with its lowest point at . It reaches exactly on the circle , the same circle where the cylinder meets the -plane.  The solid consists of the points inside the cylinder that lie above the hemisphere and below the plane: At the center , this range for is the full interval . At the rim , it shrinks to . The part with is the solid cylinder , , and the part with is the solid lower half of the unit ball, , . The solid is therefore a can of radius and height with a hemispherical bowl attached beneath it along the unit disk in the -plane, like the rounded end of a test tube, shown in .   The solid bounded below by the hemisphere , above by the plane , and on the outside by the cylinder : a solid cylinder of height sitting on a solid half-ball, the two joined along the unit disk in the -plane.    A short solid cylinder whose bottom is closed off by a rounded bowl. The flat top of the cylinder lies in the plane z equals 1 and its side is the cylinder x squared plus y squared equals 1. Below the xy-plane the solid continues as the lower half of the unit sphere, reaching down to the point zero, zero, negative one, like the rounded end of a test tube.       "
},
{
  "id": "rs19-2",
  "level": "2",
  "url": "worksheet-assignment-4.html#rs19-2",
  "type": "Worksheet Exercise",
  "number": "5.7.5",
  "title": "",
  "body": "  Write each combination of vectors as a single vector. See .                    The quadrilateral with vertices , , , and , with its diagonals.                 P    Q    R    S                     By the triangle law, placing at the tip of ,     Since ,     Chaining the three vectors tip to tail,       "
},
{
  "id": "pp-9",
  "level": "2",
  "url": "worksheet-assignment-4.html#pp-9",
  "type": "Worksheet Exercise",
  "number": "5.7.6",
  "title": "",
  "body": "  Find a vector of length 3 pointing in the opposite direction from the vector .    The given vector has length , so the unit vector in its direction is . Multiplying by reverses the direction and gives length :    "
},
{
  "id": "m1-2",
  "level": "2",
  "url": "worksheet-assignment-4.html#m1-2",
  "type": "Worksheet Exercise",
  "number": "5.7.7",
  "title": "",
  "body": "  Let be the vector that goes from the point to the point . Find a vector of length that points in the same direction as .    The vector from to is obtained by subtracting the tail from the head:   Its length is   The unit vector in the direction of is therefore Scaling by gives a vector of length pointing the same way:    "
},
{
  "id": "vec-parallelogram-space",
  "level": "2",
  "url": "worksheet-assignment-4.html#vec-parallelogram-space",
  "type": "Worksheet Exercise",
  "number": "5.7.8",
  "title": "A parallelogram in space.",
  "body": " A parallelogram in space   Consider the four points    Show that is a parallelogram.    Find the point at which the two diagonals of meet.    Find the perimeter of .          A quadrilateral is a parallelogram exactly when one pair of opposite sides is given by the same vector, since equal vectors have both the same direction and the same length. Along the sides and , Since , these two sides are parallel and have equal length, so is a parallelogram. The other pair of sides matches as well: See .    The diagonals of a parallelogram bisect each other, so is the midpoint of . Using position vectors and , Travelling along the other diagonal instead, with , the same point, which confirms both the answer and part A. Hence .    Opposite sides have equal length, so the perimeter is , where The perimeter is therefore . Since , this parallelogram is not a rhombus.      The parallelogram , with drawn in blue and in magenta. The diagonals and cross at their common midpoint .    Three coordinate axes labelled x, y and z. Four points A, B, C and D in space are joined into a slanted parallelogram. The two sides from A to B and from D to C are drawn as blue arrows of the same length and direction, and the two sides from A to D and from B to C are drawn as magenta arrows, also equal to each other. The two diagonals, from A to C and from B to D, are dashed grey segments that cross at a marked red point M in the middle of the parallelogram.       "
},
{
  "id": "worksheet-assignment-5",
  "level": "1",
  "url": "worksheet-assignment-5.html",
  "type": "Worksheet",
  "number": "5.8",
  "title": "Assignment 5",
  "body": " Assignment 5   These problems use the dot product to measure angles and to split a vector into a piece along a given direction and a piece orthogonal to it, use the cross product to build normal vectors, areas and orthogonal directions, and parametrize plane curves and curves of intersection in space. If you would like to review the material first, see , and .     Consider the two vectors and . Write as the sum of a vector parallel to and a vector orthogonal to .    We have and . The component of parallel to is and the component orthogonal to is Here is parallel to and is orthogonal to . Note that .      Determine whether the following pairs of vectors are orthogonal, parallel, or neither.    and      and      and , where , , and are non-zero real numbers.           Parallel , since : indeed . (Two vectors are parallel exactly when one is a scalar multiple of the other.)     Orthogonal , since .     Orthogonal , since . They are not parallel, because has a non-zero component while does not.         A 100-meter dash is run on a track in the direction of the vector . The wind velocity is km\/hr. The rules say that a legal wind speed measured in the direction of the dash must not exceed 5 km\/hr.   Will the race results be disqualified due to an illegal wind? Justify your answer.    Find the velocity vector of the wind in the direction of the dash.       Let be the direction of the dash and the wind velocity. Then    The wind speed measured in the direction of the dash is the length of the projection of onto : Since , the wind is legal and the race results will not be disqualified.    The velocity vector of the wind in the direction of the dash is the vector projection As a check, its length is , matching part A.        True or False   If and are two non-zero vectors in , then .  Justify your answer fully: give a proof if the statement is true, or a counterexample if it is false.    Counterexample: take and . Then and .      Let be the vector .   Find a non-zero vector orthogonal to .    Find a vector orthogonal to both and .          We need with . Any solution will do; taking leaves , so , works: (There are infinitely many correct answers.)    The cross product is orthogonal to both: Dividing by gives the simpler answer .         Suppose , and . Find    ;     .        (a) Let be the angle between the two vectors, . From , Since , (We cannot determine the sign of , since could be or ; this is exactly why the problem asks for the absolute value.) Therefore    (b) The projection is , so its length is As a sanity check, , which is less than , as a shadow must be.      Find the Cartesian equation for the curve represented by the following parametric equations, then graph it:     From the second equation, , and hence For the range, note that gives and correspondingly . The curve is the portion of from to , shown in .   The curve traced by the parametric equations for , from to .     c(t) = (t, t^(1\/2) - 1)        y=\\sqrt{x}-1    (1,0)    (4,1)                   Provide a parametrized form of the curve given by Assume that the curve is traced counter-clockwise as the parameter increases.    We complete the squares: This is an ellipse centered at . Setting gives the counter-clockwise parametrization See .   The ellipse , centered at with semi-axes and , traced counter-clockwise.     ell(t) = (5*cos(t) + 4.5826, 2.5*sin(t) - 1)        \\left(\\sqrt{21},-1\\right)    t                      Parametrize the intersection of and the plane .    Which axis is perpendicular to the plane ?          Substituting into the equation of the sphere, a circle of radius lying in the plane . Hence     The plane has normal vector , so the -axis is perpendicular to it.         Consider the curve .   Sketch the curve and label its important points.    Parametrize the entire curve using one parametrization.        (a) Divide both sides by to put the equation in standard form:   This is an ellipse with centre , semi-axis in the -direction and semi-axis in the -direction. Since , the major axis is vertical. The four vertices are and the foci lie on the vertical axis at distance from the centre. See .   The ellipse , with centre , horizontal semi-axis and vertical semi-axis .    A tall narrow ellipse centred at the point one comma negative four. Its topmost and bottommost points are one comma negative two and one comma negative six, and its leftmost and rightmost points are one half comma negative four and three halves comma negative four.     ell(t) = (1 + 0.5*cos(t), -4 + 2*sin(t))           (1,-4)    (1,-2)    (1,-6)    \\left(\\tfrac12,-4\\right)    \\left(\\tfrac32,-4\\right)               (b) For a circle we would use , . Here the standard form tells us that play the roles of and , since their squares add to . So we set which gives Letting run over a full period of length traces the entire ellipse exactly once, counterclockwise, starting at the right vertex .    "
},
{
  "id": "rs19-4",
  "level": "2",
  "url": "worksheet-assignment-5.html#rs19-4",
  "type": "Worksheet Exercise",
  "number": "5.8.1",
  "title": "",
  "body": "  Consider the two vectors and . Write as the sum of a vector parallel to and a vector orthogonal to .    We have and . The component of parallel to is and the component orthogonal to is Here is parallel to and is orthogonal to . Note that .   "
},
{
  "id": "rw22-4",
  "level": "2",
  "url": "worksheet-assignment-5.html#rw22-4",
  "type": "Worksheet Exercise",
  "number": "5.8.2",
  "title": "",
  "body": "  Determine whether the following pairs of vectors are orthogonal, parallel, or neither.    and      and      and , where , , and are non-zero real numbers.           Parallel , since : indeed . (Two vectors are parallel exactly when one is a scalar multiple of the other.)     Orthogonal , since .     Orthogonal , since . They are not parallel, because has a non-zero component while does not.      "
},
{
  "id": "rw17-4",
  "level": "2",
  "url": "worksheet-assignment-5.html#rw17-4",
  "type": "Worksheet Exercise",
  "number": "5.8.3",
  "title": "",
  "body": "  A 100-meter dash is run on a track in the direction of the vector . The wind velocity is km\/hr. The rules say that a legal wind speed measured in the direction of the dash must not exceed 5 km\/hr.   Will the race results be disqualified due to an illegal wind? Justify your answer.    Find the velocity vector of the wind in the direction of the dash.       Let be the direction of the dash and the wind velocity. Then    The wind speed measured in the direction of the dash is the length of the projection of onto : Since , the wind is legal and the race results will not be disqualified.    The velocity vector of the wind in the direction of the dash is the vector projection As a check, its length is , matching part A.      "
},
{
  "id": "rw23-9-a",
  "level": "2",
  "url": "worksheet-assignment-5.html#rw23-9-a",
  "type": "Worksheet Exercise",
  "number": "5.8.4",
  "title": "True or False.",
  "body": " True or False   If and are two non-zero vectors in , then .  Justify your answer fully: give a proof if the statement is true, or a counterexample if it is false.    Counterexample: take and . Then and .   "
},
{
  "id": "pp-8",
  "level": "2",
  "url": "worksheet-assignment-5.html#pp-8",
  "type": "Worksheet Exercise",
  "number": "5.8.5",
  "title": "",
  "body": "  Let be the vector .   Find a non-zero vector orthogonal to .    Find a vector orthogonal to both and .          We need with . Any solution will do; taking leaves , so , works: (There are infinitely many correct answers.)    The cross product is orthogonal to both: Dividing by gives the simpler answer .      "
},
{
  "id": "m2b-4",
  "level": "2",
  "url": "worksheet-assignment-5.html#m2b-4",
  "type": "Worksheet Exercise",
  "number": "5.8.6",
  "title": "",
  "body": "  Suppose , and . Find    ;     .        (a) Let be the angle between the two vectors, . From , Since , (We cannot determine the sign of , since could be or ; this is exactly why the problem asks for the absolute value.) Therefore    (b) The projection is , so its length is As a sanity check, , which is less than , as a shadow must be.   "
},
{
  "id": "rf-2",
  "level": "2",
  "url": "worksheet-assignment-5.html#rf-2",
  "type": "Worksheet Exercise",
  "number": "5.8.7",
  "title": "",
  "body": "  Find the Cartesian equation for the curve represented by the following parametric equations, then graph it:     From the second equation, , and hence For the range, note that gives and correspondingly . The curve is the portion of from to , shown in .   The curve traced by the parametric equations for , from to .     c(t) = (t, t^(1\/2) - 1)        y=\\sqrt{x}-1    (1,0)    (4,1)                "
},
{
  "id": "rw23-8",
  "level": "2",
  "url": "worksheet-assignment-5.html#rw23-8",
  "type": "Worksheet Exercise",
  "number": "5.8.8",
  "title": "",
  "body": "  Provide a parametrized form of the curve given by Assume that the curve is traced counter-clockwise as the parameter increases.    We complete the squares: This is an ellipse centered at . Setting gives the counter-clockwise parametrization See .   The ellipse , centered at with semi-axes and , traced counter-clockwise.     ell(t) = (5*cos(t) + 4.5826, 2.5*sin(t) - 1)        \\left(\\sqrt{21},-1\\right)    t                "
},
{
  "id": "pp-15",
  "level": "2",
  "url": "worksheet-assignment-5.html#pp-15",
  "type": "Worksheet Exercise",
  "number": "5.8.9",
  "title": "",
  "body": "     Parametrize the intersection of and the plane .    Which axis is perpendicular to the plane ?          Substituting into the equation of the sphere, a circle of radius lying in the plane . Hence     The plane has normal vector , so the -axis is perpendicular to it.      "
},
{
  "id": "m2a-2",
  "level": "2",
  "url": "worksheet-assignment-5.html#m2a-2",
  "type": "Worksheet Exercise",
  "number": "5.8.10",
  "title": "",
  "body": "  Consider the curve .   Sketch the curve and label its important points.    Parametrize the entire curve using one parametrization.        (a) Divide both sides by to put the equation in standard form:   This is an ellipse with centre , semi-axis in the -direction and semi-axis in the -direction. Since , the major axis is vertical. The four vertices are and the foci lie on the vertical axis at distance from the centre. See .   The ellipse , with centre , horizontal semi-axis and vertical semi-axis .    A tall narrow ellipse centred at the point one comma negative four. Its topmost and bottommost points are one comma negative two and one comma negative six, and its leftmost and rightmost points are one half comma negative four and three halves comma negative four.     ell(t) = (1 + 0.5*cos(t), -4 + 2*sin(t))           (1,-4)    (1,-2)    (1,-6)    \\left(\\tfrac12,-4\\right)    \\left(\\tfrac32,-4\\right)               (b) For a circle we would use , . Here the standard form tells us that play the roles of and , since their squares add to . So we set which gives Letting run over a full period of length traces the entire ellipse exactly once, counterclockwise, starting at the right vertex .   "
},
{
  "id": "worksheet-assignment-6",
  "level": "1",
  "url": "worksheet-assignment-6.html",
  "type": "Worksheet",
  "number": "5.9",
  "title": "Assignment 6",
  "body": " Assignment 6   These problems intersect lines with planes and measure distances between them, and identify conic sections from their equations. If you would like to review the material first, see and .     Find the vector equation of the line of intersection of the following planes:     The normal vectors are and , so the direction vector of the line of intersection is   Next we need a point on the line. Setting in the equations of the planes gives Adding the two equations gives , so and . Hence the point is on the line, and the vector equation of the line of intersection is       Find an equation of a plane containing the line and parallel to the plane , in which the coefficient of is .    Since the desired plane is parallel to , it has the same normal vector (Note that , so the line is indeed parallel to such a plane.) When , the point is on the plane, so from the point-normal form,       Calculate the distance between the following two lines:     We notice that the two lines are parallel (both have direction vector ) and therefore we can find the distance between a point on and the line . Taking on and on , we get , and .  Using the cross product, and the distance is       Find parametric equations for the line through which is normal to the plane containing , and .    From , the plane through those three points has normal vector . A line normal to the plane has as its direction vector, so through ,       Let be the line given by Find the point on that is closest to .    Write and let be the general point of . The direction vector of the line is .  The closest point is the foot of the perpendicular from , so we want the value of for which is orthogonal to . First,   Now impose :   Substituting into the parametric equations gives the closest point As a check, at we get , and as required. The distance from to the line is .      A constant force is A particle is constrained to move in directions parallel to the plane For a displacement of one unit, the work done by the force is , where is an allowed unit direction lying in the plane.   Find the unit direction in the plane that maximizes the work.    Find the maximum possible work per unit distance.    Find one unit direction in the plane for which the work is zero.       Reading the coefficients of the plane, a normal vector is A vector is parallel to the plane exactly when it is orthogonal to .   (a) Decompose the force into a normal piece and a piece lying in the plane, The first piece comes from the projection formula. Since and , we get Subtracting, As a check, this really is parallel to the plane: .  Now let be any allowed unit direction. Because is orthogonal to every vector lying in the plane, The normal part of the force is simply wasted: it presses the particle against the constraint and does no work. Writing , the largest value occurs when , that is when points in the same direction as . Since the maximizing unit vector is See .   The force splits into a piece along the normal, which does no work, and a much shorter piece lying in the plane, which is the only part that can do work. The picture is drawn to scale: while .    A tilted plane through the origin with a normal arrow. A force vector rises steeply from the origin, almost along the normal; it is resolved into a long component along the normal and a very short component lying in the plane.               O    \\mathbf n=\\left\\langle 2,-1,2\\right\\rangle    \\mathbf F    \\operatorname{proj}_{\\mathbf n}\\mathbf F    \\mathbf F_{\\parallel}    2x-y+2z=0                  (b) The maximum work per unit displacement is the length of the in-plane component, We can confirm this directly from the original force: Compare this with : the constraint costs us about of the force.  The animation in runs through parts (a) and (b) together.   Every unit vector lying in the plane is an allowed direction, so there are infinitely many of them. The work , where is the angle between and , is largest when .     (c) We want a unit vector satisfying two conditions at once: it must lie in the plane, and it must do no work. That is, or explicitly Subtracting the first equation from the second gives , and then , so . Taking gives the non-zero vector , whose length is . Hence one suitable unit vector is Indeed , and the opposite direction works equally well. Geometrically, is the direction in the plane perpendicular to : moving along it, the particle travels neither with nor against the usable part of the force.      Find the equation of the hyperbola with asymptotes and passing through the point .    Since the hyperbola meets the -axis (at ) it opens up and down, so it has the form whose asymptotes are . Setting , gives , and matching the asymptote slopes, Therefore See .   The hyperbola with its asymptotes , passing through and .     hup(t) = (t, 2*(1 + 9*t^2\/4)^(1\/2))  hdn(t) = (t, -2*(1 + 9*t^2\/4)^(1\/2))           (0,2)    y=3x                   Find the equation of the parabola with vertex at the origin and axis of symmetry the -axis, passing through the point . Then find its focus and its directrix.    The vertex is at the origin and the axis of symmetry is the -axis, so the parabola has the form whose focus is and whose directrix is the line . Only the one number is unknown, and the point pins it down: Therefore Since the parabola opens upward, its focus is and its directrix is the horizontal line .  As a check on the defining property of a parabola, the point is at distance from the focus and at distance from the directrix, and the two agree. See .   The parabola through , with focus and directrix . The point of the curve is the same distance from the focus as from the directrix.     par(t) = (t, t^2\/8)           F(0,2)    (4,2)    y=-2                      Two trees grow 100 feet apart. A 120 foot rope is attached to the first tree at a height of 100 feet and to the second tree at a height of 50 feet. A child folds an empty plastic water bottle over the rope and rappels from the high end of the rope to the low end. At each moment, the rope is taut. The point where the water bottle is folded over the rope traces a path. Ignoring the numbers, state what kind of curve the path makes: line, ellipse, parabola or hyperbola.    Let and be the two attachment points and the point where the bottle folds over the taut rope. Because the rope is taut and has fixed total length, the two straight segments and together always use up the whole rope: This is precisely the defining property of an ellipse with foci and . (The curve exists because : the distance between the attachment points is feet.) So the path is an arc of an ellipse , lying in the vertical plane containing the two trees. Since the bottle hangs below the rope, stays on the lower half of the ellipse. See and .   The two trees, with the rope tied at , 100 feet up the first tree, and at , 50 feet up the second, and the taut rope at three moments. The point where the bottle folds over the rope traces the blue curve.     ell(t) = (50 + 53.6656*cos(t) + 9.7468*sin(t), 75 - 26.8328*cos(t) + 19.4936*sin(t))        100\\text{ ft}                    A    B    P                    The curve of is part of the ellipse with foci and : wherever is, the two straight pieces of rope add up to feet. The bottle only travels the solid part, between the two trees; the dashed rest of the ellipse is out of its reach.     ell(t) = (50 + 53.6656*cos(t) + 9.7468*sin(t), 75 - 26.8328*cos(t) + 19.4936*sin(t))              A    B    P    |AP|    |PB|                  The animation in follows the bottle down the rope, then carries the taut rope all the way round the ellipse.   As the bottle slides down the taut rope, its fold point traces the blue arc while stays feet. Carried all the way round, the taut rope draws the whole ellipse with foci and ; the bottle reaches only the solid arc between the trees.      "
},
{
  "id": "rf-4",
  "level": "2",
  "url": "worksheet-assignment-6.html#rf-4",
  "type": "Worksheet Exercise",
  "number": "5.9.1",
  "title": "",
  "body": "  Find the vector equation of the line of intersection of the following planes:     The normal vectors are and , so the direction vector of the line of intersection is   Next we need a point on the line. Setting in the equations of the planes gives Adding the two equations gives , so and . Hence the point is on the line, and the vector equation of the line of intersection is    "
},
{
  "id": "rw21-5",
  "level": "2",
  "url": "worksheet-assignment-6.html#rw21-5",
  "type": "Worksheet Exercise",
  "number": "5.9.2",
  "title": "",
  "body": "  Find an equation of a plane containing the line and parallel to the plane , in which the coefficient of is .    Since the desired plane is parallel to , it has the same normal vector (Note that , so the line is indeed parallel to such a plane.) When , the point is on the plane, so from the point-normal form,    "
},
{
  "id": "rs19-5",
  "level": "2",
  "url": "worksheet-assignment-6.html#rs19-5",
  "type": "Worksheet Exercise",
  "number": "5.9.3",
  "title": "",
  "body": "  Calculate the distance between the following two lines:     We notice that the two lines are parallel (both have direction vector ) and therefore we can find the distance between a point on and the line . Taking on and on , we get , and .  Using the cross product, and the distance is    "
},
{
  "id": "pp-17",
  "level": "2",
  "url": "worksheet-assignment-6.html#pp-17",
  "type": "Worksheet Exercise",
  "number": "5.9.4",
  "title": "",
  "body": "  Find parametric equations for the line through which is normal to the plane containing , and .    From , the plane through those three points has normal vector . A line normal to the plane has as its direction vector, so through ,    "
},
{
  "id": "m2b-5",
  "level": "2",
  "url": "worksheet-assignment-6.html#m2b-5",
  "type": "Worksheet Exercise",
  "number": "5.9.5",
  "title": "",
  "body": "  Let be the line given by Find the point on that is closest to .    Write and let be the general point of . The direction vector of the line is .  The closest point is the foot of the perpendicular from , so we want the value of for which is orthogonal to . First,   Now impose :   Substituting into the parametric equations gives the closest point As a check, at we get , and as required. The distance from to the line is .   "
},
{
  "id": "dp-constrained-work",
  "level": "2",
  "url": "worksheet-assignment-6.html#dp-constrained-work",
  "type": "Worksheet Exercise",
  "number": "5.9.6",
  "title": "",
  "body": "  A constant force is A particle is constrained to move in directions parallel to the plane For a displacement of one unit, the work done by the force is , where is an allowed unit direction lying in the plane.   Find the unit direction in the plane that maximizes the work.    Find the maximum possible work per unit distance.    Find one unit direction in the plane for which the work is zero.       Reading the coefficients of the plane, a normal vector is A vector is parallel to the plane exactly when it is orthogonal to .   (a) Decompose the force into a normal piece and a piece lying in the plane, The first piece comes from the projection formula. Since and , we get Subtracting, As a check, this really is parallel to the plane: .  Now let be any allowed unit direction. Because is orthogonal to every vector lying in the plane, The normal part of the force is simply wasted: it presses the particle against the constraint and does no work. Writing , the largest value occurs when , that is when points in the same direction as . Since the maximizing unit vector is See .   The force splits into a piece along the normal, which does no work, and a much shorter piece lying in the plane, which is the only part that can do work. The picture is drawn to scale: while .    A tilted plane through the origin with a normal arrow. A force vector rises steeply from the origin, almost along the normal; it is resolved into a long component along the normal and a very short component lying in the plane.               O    \\mathbf n=\\left\\langle 2,-1,2\\right\\rangle    \\mathbf F    \\operatorname{proj}_{\\mathbf n}\\mathbf F    \\mathbf F_{\\parallel}    2x-y+2z=0                  (b) The maximum work per unit displacement is the length of the in-plane component, We can confirm this directly from the original force: Compare this with : the constraint costs us about of the force.  The animation in runs through parts (a) and (b) together.   Every unit vector lying in the plane is an allowed direction, so there are infinitely many of them. The work , where is the angle between and , is largest when .     (c) We want a unit vector satisfying two conditions at once: it must lie in the plane, and it must do no work. That is, or explicitly Subtracting the first equation from the second gives , and then , so . Taking gives the non-zero vector , whose length is . Hence one suitable unit vector is Indeed , and the opposite direction works equally well. Geometrically, is the direction in the plane perpendicular to : moving along it, the particle travels neither with nor against the usable part of the force.   "
},
{
  "id": "pp-20",
  "level": "2",
  "url": "worksheet-assignment-6.html#pp-20",
  "type": "Worksheet Exercise",
  "number": "5.9.7",
  "title": "",
  "body": "  Find the equation of the hyperbola with asymptotes and passing through the point .    Since the hyperbola meets the -axis (at ) it opens up and down, so it has the form whose asymptotes are . Setting , gives , and matching the asymptote slopes, Therefore See .   The hyperbola with its asymptotes , passing through and .     hup(t) = (t, 2*(1 + 9*t^2\/4)^(1\/2))  hdn(t) = (t, -2*(1 + 9*t^2\/4)^(1\/2))           (0,2)    y=3x                "
},
{
  "id": "exer-parabola-focus-directrix",
  "level": "2",
  "url": "worksheet-assignment-6.html#exer-parabola-focus-directrix",
  "type": "Worksheet Exercise",
  "number": "5.9.8",
  "title": "",
  "body": "  Find the equation of the parabola with vertex at the origin and axis of symmetry the -axis, passing through the point . Then find its focus and its directrix.    The vertex is at the origin and the axis of symmetry is the -axis, so the parabola has the form whose focus is and whose directrix is the line . Only the one number is unknown, and the point pins it down: Therefore Since the parabola opens upward, its focus is and its directrix is the horizontal line .  As a check on the defining property of a parabola, the point is at distance from the focus and at distance from the directrix, and the two agree. See .   The parabola through , with focus and directrix . The point of the curve is the same distance from the focus as from the directrix.     par(t) = (t, t^2\/8)           F(0,2)    (4,2)    y=-2                   "
},
{
  "id": "pp-21",
  "level": "2",
  "url": "worksheet-assignment-6.html#pp-21",
  "type": "Worksheet Exercise",
  "number": "5.9.9",
  "title": "",
  "body": "  Two trees grow 100 feet apart. A 120 foot rope is attached to the first tree at a height of 100 feet and to the second tree at a height of 50 feet. A child folds an empty plastic water bottle over the rope and rappels from the high end of the rope to the low end. At each moment, the rope is taut. The point where the water bottle is folded over the rope traces a path. Ignoring the numbers, state what kind of curve the path makes: line, ellipse, parabola or hyperbola.    Let and be the two attachment points and the point where the bottle folds over the taut rope. Because the rope is taut and has fixed total length, the two straight segments and together always use up the whole rope: This is precisely the defining property of an ellipse with foci and . (The curve exists because : the distance between the attachment points is feet.) So the path is an arc of an ellipse , lying in the vertical plane containing the two trees. Since the bottle hangs below the rope, stays on the lower half of the ellipse. See and .   The two trees, with the rope tied at , 100 feet up the first tree, and at , 50 feet up the second, and the taut rope at three moments. The point where the bottle folds over the rope traces the blue curve.     ell(t) = (50 + 53.6656*cos(t) + 9.7468*sin(t), 75 - 26.8328*cos(t) + 19.4936*sin(t))        100\\text{ ft}                    A    B    P                    The curve of is part of the ellipse with foci and : wherever is, the two straight pieces of rope add up to feet. The bottle only travels the solid part, between the two trees; the dashed rest of the ellipse is out of its reach.     ell(t) = (50 + 53.6656*cos(t) + 9.7468*sin(t), 75 - 26.8328*cos(t) + 19.4936*sin(t))              A    B    P    |AP|    |PB|                  The animation in follows the bottle down the rope, then carries the taut rope all the way round the ellipse.   As the bottle slides down the taut rope, its fold point traces the blue arc while stays feet. Carried all the way round, the taut rope draws the whole ellipse with foci and ; the bottle reaches only the solid arc between the trees.     "
},
{
  "id": "worksheet-review-problems-2",
  "level": "1",
  "url": "worksheet-review-problems-2.html",
  "type": "Worksheet",
  "number": "5.10",
  "title": "Review Problems #2",
  "body": " Review Problems #2   These are the problems from the Chapter 3 topics that were not assigned in Assignments 4-6, collected here for review. They are not assigned, but they are fair game on an exam. The problems marked with a star ( ), at the end, are the exception: those are for the interested reader and will not be examined.  The topics they cover, with links to the notes:               Describing More Equations and Inequalities Geometrically   Describe the geometrical meaning of the following equalities and inequalities.              A. This is the set of all points whose -coordinate equals , that is . Both and are unrestricted, so it is a plane parallel to the -plane, sitting two units to the negative side of it, shown in .   Part A : the plane , parallel to the -plane.    A shaded rectangle parallel to the x z plane, offset from it in the negative y direction, representing the plane y equals negative two.       B. This is the intersection of the two planes and , which is a line. Only is unrestricted, so the line is parallel to the -axis and passes through the point , as shown in .   Part B : the planes and meet in a line parallel to the -axis, highlighted in red.    Two shaded planes, one for y equals negative two and one for z equals one, crossing each other. Their intersection is a red line parallel to the x axis.       C. Comparing with the standard equation of a sphere, this is the sphere of radius centered at . Note the center lies in the -plane, and since the radius is the sphere reaches from up to , as shown in .   Part C : the sphere , of radius centered at .    A shaded sphere of radius three, offset from the origin toward the point two, negative one, zero, with a dotted segment from the origin to its center and a dashed ellipse marking its equator.       D. Replacing the equality by gives the solid ball: every point whose distance from is at most . The extra condition keeps only the points on one side of the plane . That plane passes through the center of the ball, so exactly half of the ball survives: the region is a solid half-ball of radius , whose flat face is the disk of radius cut out of the plane , shown in .   Part D : the half-ball of radius centered at , cut by the condition , a plane through its center.    A shaded hemisphere sitting above a flat disk face at the plane y equals negative one, offset from the origin toward the point two, negative one, zero, with a dotted segment from the origin to the center of the disk.       E. In the -plane, is a circle of radius centered at the origin. In space is unrestricted, so the equation represents an infinitely long cylinder of radius whose axis is the -axis. Had the missing variable been instead, the axis would have been the -axis: the axis of the cylinder is always the axis of the variable that does not appear. The left half of shows this cylinder.   F. The extra condition cuts the cylinder of part E down to a piece of length , running from the circle in the plane to the circle in the plane , as on the right of . It is a tube, not a solid: the two end disks are not included, since the equation forces exactly.   Parts E and F . On the left, the infinite cylinder , whose axis is the -axis; the dashed lines indicate that it continues without bound in both directions. On the right, the same cylinder cut down to .    Two pictures side by side. On the left, a tube of radius two lying along the x axis, with dashed lines continuing past both ends to show that it is unbounded. On the right, the same tube cut off by the plane x equals zero at one end and the plane x equals five at the other, leaving a piece of length five with open ends.       G. The condition says nothing about , so whenever a point satisfies it, so does the whole vertical line through that point. In the -plane the equation describes a line through the origin, and sweeping that line vertically gives a plane: the plane containing the -axis that cuts the -plane along the line , shown in . It is not parallel to any coordinate plane, unlike part A .   Part G : the plane . It contains the -axis and meets the -plane in the line , drawn in red.    A shaded plane standing vertically and cutting diagonally through the first and third octants. It contains the z axis, and the red line where it meets the horizontal x y plane runs diagonally between the x and y axes.         A Solid Bounded by a Cylinder and a Plane   Consider the solid region bounded by the three surfaces restricted to . Describe each of the three bounding surfaces, and describe the solid region they enclose.    The equation is missing , so it is the infinite cylinder of radius whose axis is the -axis. The equation is the -plane, and is a plane tilted with respect to all three coordinate axes.  Solving the third equation for gives . Over the disk enclosed by the cylinder, this height stays positive: the largest value of on that disk is , attained in the direction , so throughout the disk. The tilted plane therefore never dips below the -plane over the region enclosed by the cylinder.  The solid is the piece of the solid cylinder lying between the flat base and the slanted lid : an oblique, truncated cylinder whose base is the disk of radius in the -plane and whose slanted top is an ellipse, shown in .   The solid bounded by , the cylinder , and the tilted plane . The disk in the -plane is the flat base, and the plane, hatched in pink, cuts the cylinder in an ellipse that forms the slanted top.    A cylinder of radius two centered on the z axis, standing on a shaded disk in the x y plane. The cylinder is sliced off at a slant by a tilted plane, hatched in pink, that meets it in an ellipse forming the top of the solid.          The vectors , and have their tails at the origin. Find the value of that will make their heads collinear.  Three points are collinear when they all lie on one straight line. Two points always do, so the condition is a condition on the third: it has to lie on the line already determined by the other two.    The heads are the points , , and , and we want all three on a single line. Two of them are already given, so the line is fixed: the line through the first two has slope For to lie on that same line, the slope from to must also be :   Equivalently, in vector language: the three heads are collinear exactly when the displacement vectors between them are parallel. Here and , and these are parallel exactly when , that is , giving again.      Two vectors and are drawn with a common tail; points up and to the right, points up and to the left, and the angle between them is slightly larger than a right angle. Sketch and clearly label a diagram showing , , and .    To make the picture concrete let us take and , which have roughly the directions described. Everything below is a statement about the geometry , so the same picture is correct for any pair of vectors in that configuration.  The difference is the vector that, added to , gives . So when and are drawn from a common tail, is the arrow that runs from the tip of   to the tip of  . (Here it is .) It is easy to get this backwards; the check is that . See .    runs from the tip of to the tip of .    A blue arrow u points up and to the right and a green arrow v points up and to the left from a common tail. An orange arrow runs from the tip of u to the tip of v, representing v minus u.          \\vec u    \\vec v    \\vec v-\\vec u                   Find the projection of on .    With and , so The negative scalar tells us the projection points opposite to , i.e. the angle between and is obtuse.      Let be the vector from to .   Find a non-zero unit vector that is orthogonal to .    Find the angle between and .       First,    (a) We need any non-zero with . Writing , the condition is This is one equation in three unknowns, so there are infinitely many answers; we just pick a convenient one. Taking gives , so , works: Finally we normalize:    (b) With we have Therefore so The angle is slightly less than a right angle, which matches the fact that the dot product is positive but small.      Let and . Find an equation for the set of all points such that is orthogonal to . Then sketch the resulting surface in three dimensions.    The two vectors are   Orthogonality means the dot product vanishes:   Now complete the square in and in :   This is the sphere of radius centred at . That centre is exactly the midpoint of and , and the radius is exactly half of . This is the three-dimensional version of the familiar fact from plane geometry: the points from which a given segment subtends a right angle form the circle having that segment as a diameter. See .   The set of points with is the sphere having as a diameter, namely .    A sphere in three dimensional space with the segment from A at zero, zero, one to B at zero, two, three drawn as a diameter. A point P is marked on the sphere and the two segments from P to A and from P to B meet at a right angle.          Two vectors and are drawn with a common tail; points up and to the right, points up and to the left, and the angle between them is slightly larger than a right angle. Sketch and clearly label a diagram showing , , and .    To make the picture concrete let us take and , which have roughly the directions described. Everything below is a statement about the geometry , so the same picture is correct for any pair of vectors in that configuration.  The projection of onto is the shadow that casts on the line through , obtained by dropping a perpendicular from the tip of to that line. Algebraically, Because the angle between and is obtuse , the dot product is negative and the projection points in the direction opposite to . This is the feature of the picture the problem is testing. See .   Since the angle between and is obtuse, points opposite to .    A blue arrow u points up and to the right and a green arrow v points up and to the left from a common tail. A short dark red arrow along the line of u points backwards, away from u, with a dashed perpendicular from the tip of v, representing the projection of v onto u.            \\vec u    \\vec v    \\operatorname{proj}_{\\vec u}\\vec v                   Suppose and are non-zero vectors satisfying and Without finding the coordinates of either vector:   Compute .    Find .    Find the angle between and .    Determine whether the angle is acute, right, or obtuse.       The whole problem rests on one idea: the square of a length is a dot product, . Expanding with the distributive property, These two identities are the algebraic form of the parallelogram in : the diagonals of the parallelogram built on and are and .   (a) Subtracting the second identity from the first makes the and terms cancel, leaving only the dot product: Substituting the two given lengths, and therefore .  It is worth pausing to check that the data are consistent. Adding the two identities instead of subtracting gives the parallelogram law, and indeed , exactly as it should be.   (b) We are told and , so A length is never negative, so .   (c) For non-zero vectors, , so and therefore    (d) Since and the lengths are positive, . Hence and the angle is obtuse . Notice that we could have answered this part immediately after part (a), without knowing either length: the sign of the dot product already decides the type of angle.   The parallelogram built on and . Its diagonals are , of length , and , of length . One short diagonal together with one long one forces the angle between the sides to be obtuse.    A parallelogram with two vectors u and v drawn from a common corner, showing the short diagonal u plus v and the long diagonal u minus v, with an obtuse angle marked between u and v.             \\theta    \\mathbf u,\\ \\|\\mathbf u\\| = 7    \\mathbf v,\\ \\|\\mathbf v\\| = 4\\sqrt3    \\mathbf u+\\mathbf v,\\ \\text{length } 5    \\mathbf u-\\mathbf v,\\ \\text{length } 13                  A remark on the data. The two diagonal lengths by themselves already determine , and the condition then follows automatically from the parallelogram law. So the individual lengths are not pinned down by that data alone: the pair , fits equally well and gives the same angle, while other splits of give different angles. This is why the extra condition is needed for parts (b) and (c).         Find the area of the triangle with vertices , , .    Find the equation of the plane containing the triangle.       Take as the base vertex and form two edge vectors: Their cross product is    The magnitude of the cross product is the area of the parallelogram spanned by and , so the triangle has half that area:     The cross product is normal to the plane, so the plane has the form . Substituting the point gives , hence          Two vectors and are drawn with a common tail; points up and to the right, points up and to the left, and the angle between them is slightly larger than a right angle. Sketch and clearly label a diagram showing , , and .    To make the picture concrete let us take and , which have roughly the directions described. Everything below is a statement about the geometry , so the same picture is correct for any pair of vectors in that configuration.  The cross product is perpendicular to both, hence perpendicular to the page. The right-hand rule (curl the fingers of the right hand from towards through the smaller angle) shows that it points out of the page , which we draw as a circle with a dot in it. Indeed, treating the vectors as lying in the -plane, and the -component is positive. Its length, , is the area of the parallelogram spanned by and . See .    points out of the page, drawn as a circle with a dot at its centre.    A blue arrow u points up and to the right and a green arrow v points up and to the left from a common tail. A circle with a dot at its centre represents u cross v, a vector pointing out of the page.           \\vec u    \\vec v    \\vec u\\times\\vec v                   Consider the curve of intersection of the surfaces and .   Parametrize the curve.    Find the projection of the curve onto the -plane, and give a Cartesian equation for it.        (a) The first surface does not involve ; dividing by , which is an ellipse in the -plane with semi-axes (in ) and (in ). It is parametrized by , . The second surface simply forces , so    (b) Projecting onto the -plane just means forgetting the -coordinate, so the projected curve is parametrized by the first two components alone, To turn that into a Cartesian equation, eliminate with : The shadow is an ellipse in the -plane with semi-axes in the -direction and in the -direction. This is the same ellipse we started from in the -plane, which is no accident: the plane carries the -coordinate over to the -coordinate unchanged.      Find the intersection of the line and the plane .    The parametric equations of the line are Substituting into the equation of the plane, and , , . The intersection is the point .      Find the distance between the two planes     Dividing the second equation by gives , so both planes have the same normal vector and are therefore parallel . (They are distinct, since .)  Pick any point on the first plane, say , and any point on the second, say . Then , and the distance between the planes is the length of the projection of onto :       Find the angle between the planes and .    The angle between two planes equals the angle between their normal vectors, and : so .      There is a line parametrized by , , . The line passes through some point whose -coordinate is . Find an equation for the plane through normal to .    First locate . Setting , so and , i.e. .  A plane normal to has the direction vector of as its normal vector, . Therefore the plane is       A surveyor determines that the three points all lie on a flat surface .   Find the point of that is closest to the point .    Find parametric equations for a line that passes through , never crosses , and satisfies .        Finding the plane. Two vectors lying in are A normal vector is their cross product: Note , which will be convenient. Using the point , the plane is (Check: gives and gives .)   (a) The closest point of a plane to a given point is the foot of the perpendicular from , which we reach by moving from in the direction of the normal. So consider and find the value of for which this point lies on : Therefore the closest point is (Check: .) Incidentally, the distance from to is . See .   Schematic picture of . From we travel along the normal direction until we hit , arriving at . Any line through whose direction is perpendicular to stays parallel to and never meets it.    A tilted plane W drawn as a parallelogram, with the point Q below it. A normal arrow runs from Q up to the foot of the perpendicular on the plane, and a second line through Q is drawn parallel to the plane, never meeting it.       (b) A line never crosses the plane exactly when it is parallel to and does not lie in it. Since is not on (we saw ), we only need the direction vector to be perpendicular to the normal:   The extra requirement forces the two lines and to agree for all , which happens exactly when . Substituting , Choosing and gives , and the line is Indeed for every , and , so the line is parallel to and, starting from a point off , never reaches it.      Which Identity Fails?   Exactly one of the following is not valid for all vectors in . Which one?         This one is valid. Both sides equal the determinant with rows , so the dot and the cross may be interchanged.         Correct — the cross product is not associative . Take and . Then The left side lies in the plane of and ; the right side lies in the plane of and . There is no reason for those to agree.         This one is valid — the cross product is distributive over addition. (It is only associativity that fails.)         This one is valid: it is the BAC-CAB triple product expansion. It looks the most exotic of the four, which is exactly why it is worth remembering that it is true.       Distance Between Skew Lines   Consider the two lines They are skew. Let be the direction vectors and let join a point of to a point of .  The absolute value of the scalar triple product equals .  The distance between the two lines, to three decimal places, is .      Correct.     Nearly — the triple product itself is , but the question asks for its absolute value .       Correct.     That is , the denominator . You still need to divide the triple product by it.      You appear to have divided by rather than by .       The vector is perpendicular to both lines, so the distance is the length of the projection of onto it: .    With and , Taking ,       *Why a Magnetic Field Cannot Change a Particle's Speed    Starred problem. This one is for the interested reader. It will not be examined.  Arrange the steps below into a correct proof that the magnetic force does no work, and therefore that a charged particle in a magnetic field moves at constant speed.      Let a particle of mass and charge move with velocity through a magnetic field .    The force on the particle is .    By definition, a cross product is perpendicular to both of its factors, so is perpendicular to .    Hence .    The kinetic energy satisfies .    Therefore , so is constant: the field changes the particle's direction but never its speed.      *Circular Motion from a Perpendicular Force    Starred problem. This one is for the interested reader. It will not be examined.  Through this guided exercise, we prove that a force of constant magnitude that always points perpendicular to the velocity drives the particle around a circle. We then apply it to a charged particle in a magnetic field.  Both of the products you have met so far appear, and they do genuinely different jobs. Watch for them:   the dot product is used, through , to determine whether the speed of a particle acted upon by a perpendicular force can change,    the cross product is used to determine the direction and magnitude of the force that keeps a charged particle moving in a uniform magnetic field.         A particle of mass moves under a force of constant magnitude that is always perpendicular to its velocity . Show that the particle's speed is constant.    Since is perpendicular to , we have   Now consider the square of the speed, . Using the product rule for the dot product The product rule holds for the dot product just as it does for ordinary multiplication: . Taking makes the two terms equal, which gives the step used here, . and then Newton's second law , So never changes, and hence neither does the speed .   Why the dot product is the right tool here. The quantity is the rate at which the force does work on the particle. A force with a forward component speeds the particle up; a force with a backward component slows it down. Only the part of lying along can change the speed, and the dot product is exactly the mathematical tool that isolates that part. When it vanishes, can only change the direction of the velocity but not its magnitude, and so can only turn the particle, while the speed remains constant. See .   Only the component of along can change the speed. On the left that component is non-zero, so the particle speeds up; on the right , the component is zero, and the speed cannot change.    Two panels. In the left panel a force arrow leans forward over the direction of motion and its component along the velocity is drawn in green, so the dot product is non-zero and the speed changes. In the right panel the force is perpendicular to the velocity, marked with a right angle, so it has no component along the velocity, the dot product is zero, and the speed stays constant.     pathA(t) = (t, 0.09*t^2)  pathB(t) = (t + 9, 0.09*t^2)          \\vec v  \\vec F   \\text{component along }\\vec v    \\vec F\\cdot\\vec v \\ne 0 \\;\\Rightarrow\\; \\text{speed changes}         \\vec v  \\vec F   \\text{no component along }\\vec v    \\vec F\\cdot\\vec v = 0 \\;\\Rightarrow\\; \\text{speed constant}                    During a short time interval , show that the direction of the velocity turns through the angle (Hint: draw the two velocity vectors, which have equal length, from a common tail.)    By the previous task the velocity never changes length; it only swings around. So and are two vectors of the same length , separated by the small angle we are after. Drawn from a common tail they form an isosceles triangle whose third side is , as in .  The tips of the two vectors both lie on a circle of radius . The straight side is the chord cutting off the arc of angle on that circle, and for a small angle a chord is very nearly the arc it subtends:   On the other hand Newton's second law over the short interval gives Equating the two expressions for , which is what we wanted. Notice the rate of turning is a constant , since , and all are: the particle swings around at a steady angular rate.   The two velocities have equal length (dashed arc), so the triangle is isosceles and the chord has length .    Two velocity arrows of equal length v are drawn from a common tail, separated by a small angle delta theta, with a dashed circular arc of radius v joining their tips to show the lengths are equal. A third arrow, delta v, runs from the first tip to the second; its length is about v times delta theta.             \\Delta\\theta    \\vec v(t)    \\vec v(t+\\Delta t)    \\Delta\\vec v    v  v   \\text{equal lengths} \\;\\Rightarrow\\; \\|\\Delta\\vec v\\| \\approx v\\,\\Delta\\theta    \\text{Newton:}\\; \\|\\Delta\\vec v\\| = \\tfrac{F}{m}\\Delta t \\;\\Rightarrow\\; \\Delta\\theta = \\tfrac{F}{mv}\\Delta t                     Combine with the arc-length formula to prove that     In time the particle covers the arc length . If that arc bends through the angle , then the radius of the arc is defined by . Solving for and substituting both expressions,       Conclude that the trajectory is a circle.    The quantity is built from , and , every one of which is constant — because of the first task, and by hypothesis. So the path bends through equal angles over equal arc lengths, everywhere along the trajectory: its radius of curvature is the same constant at every point.  A plane curve with constant radius of curvature is a circle. Concretely, the centre of the turn always lies a fixed distance from the particle in the direction of .   The velocity is tangent to the circle and the force points straight at the centre. Equal arcs subtend equal angles , and the ratio of the two is the constant radius .    A circle of radius R centred at O. At a point on the circle the velocity arrow is tangent and the force arrow points from the particle straight in toward the centre, meeting the velocity at a right angle. Two dashed radii mark a small angle delta theta at the centre, and the arc between them, of length delta s equals R delta theta, is highlighted.           \\Delta\\theta          O  R  \\vec v  \\vec F   \\Delta s = R\\,\\Delta\\theta    \\Delta s = v\\,\\Delta t \\quad\\text{and}\\quad \\Delta\\theta = \\tfrac{F}{mv}\\Delta t    \\Rightarrow\\;\\; R = \\dfrac{\\Delta s}{\\Delta\\theta} = \\dfrac{mv^2}{F} \\;\\;\\text{— a constant}                       A particle of charge enters a uniform magnetic field with its velocity perpendicular to the field. The magnetic force is Show that this force has magnitude .    The length of a cross product is , where is the angle between and . Here the velocity is perpendicular to the field, so and . Therefore Since is constant (we are about to confirm this) and is uniform, this magnitude is constant — the first hypothesis of part .      Explain why this force is always perpendicular to the velocity — not just at the initial instant, but at every moment of the motion.    This is the defining property of the cross product: is perpendicular to both factors, whatever they happen to be. So is perpendicular to automatically, at every instant, with no computation and no special assumption about where the particle is or which way it is heading.  If you would like it verified rather than quoted, the dot product does it in one line. Two facts are doing the work. First, the scalar triple product equals the determinant whose rows are , and . Second, a determinant with two equal rows is zero, since interchanging those two rows both leaves the determinant unchanged and reverses its sign. Taking ,   So such a magnetic field can never change the speed of a charged particle, no matter how strong it is. Here the magnetic force does no work and it solely changes the direction of the velocity.      Deduce that the particle moves in a circle, and find the radius of that circle.    The previous two tasks establish exactly the two hypotheses of part : the magnetic force has constant magnitude , and it is always perpendicular to the velocity. The argument of parts – therefore applies verbatim, and the particle travels in a circle at constant speed.  For the radius, put into : Equivalently, the magnetic force supplies precisely the inward force that circular motion demands: See . Faster particles and heavier particles travel on wider circles; stronger fields and larger charges wind them tighter.   A positive charge in a uniform field directed into the page. The force is perpendicular to automatically, so it never changes the speed — it only bends the path into a circle of radius .    A uniform magnetic field into the page, shown as a grid of small crosses. A positive charge travels counter-clockwise around a circle of radius r centred at O. At the rightmost point of the circle its velocity points straight up, tangent to the circle, and the magnetic force q v cross B points straight in toward the centre, at a right angle to the velocity.       \\times  \\times  \\times  \\times  \\times  \\times  \\times  \\times  \\times  \\times  \\times  \\times  \\times  \\times  \\times  \\times  \\times  \\times             O  r  \\vec v  \\vec F  q>0   \\vec B \\text{ into the page}    \\vec F = q\\,\\vec v\\times\\vec B \\;\\Rightarrow\\; \\|\\vec F\\| = |q|vB, \\;\\; \\vec F\\perp\\vec v \\text{ automatically}    |q|vB = \\dfrac{mv^2}{r} \\;\\;\\Longrightarrow\\;\\; r = \\dfrac{mv}{|q|B}                      *Speed and direction of a projectile    Starred problem. This one is for the interested reader. It will not be examined.  A particle is projected from with speed at an elevation to the horizontal, as in . At time it is at the point , moving with speed in a direction making an angle with the horizontal. Show that and    A particle projected from with speed at elevation . At the point reached after time , the velocity is tangent to the path and makes an angle with the horizontal; is the depth of below the directrix.      f(x) = 0.2*x*(8 - x)      \\text{directrix}      h    \\theta  v_0     v\\cos\\phi  v\\sin\\phi    \\phi  v     O  P                         Take the origin at with horizontal and vertical axes. The coordinates of at time are The horizontal and vertical components of the velocity are the time derivatives of these, so Squaring and adding eliminates : which gives the speed at time . Dividing the vertical component by the horizontal component gives the direction, that is, .     *Free fall from the directrix    Starred problem. This one is for the interested reader. It will not be examined.  The directrix of the parabolic path is the horizontal line at height above . Using the previous exercise, show that the speed of the particle at is equal to the speed it would acquire by falling freely from the level of the directrix down to . That is, if denotes the depth of below the directrix (see ), then .    From the previous exercise, since is the height of . Writing this as and recognizing as the height of the directrix above , the quantity is exactly the depth of below the directrix. Hence , the square of the speed gained by falling freely through the height .     *A collision on the directrix    Starred problem. This one is for the interested reader. It will not be examined.  Two objects move under gravity. The first is the projectile of the two previous exercises: launched from with speed at an elevation to the horizontal. The second is a ball released from rest at a point on the directrix, the horizontal line at height above . We want the two to collide at the moment the projectile is at half of its maximum height, on the way down . See .   The projectile reaches half of its maximum height at the point on the way down. The ball is released from rest at the point vertically above on the directrix, and falls the depth to meet it.     f(x) = 0.55*x*(8 - x)  C = (6.83, 4.4)      \\text{directrix } y = \\frac{v_0^2}{2g}     \\text{projectile}      H  \\frac{H}{2}       h   B  C  O                   Show that the projectile is at half of its maximum height at the two times and say which of these is on the descending branch.    The vertical motion is . It is greatest when , that is at , which gives the maximum height Setting gives the quadratic equation whose discriminant is . Hence These straddle the apex time symmetrically, as they must. The descending crossing is the later one,       Find the point on the directrix from which the ball must be released.    Released from rest, the ball has no horizontal velocity, so it falls along a vertical line: must be directly above the collision point . The projectile's horizontal coordinate at time is so the release point is In terms of the range this is comfortably past the apex at and short of the landing point, as shows.      Find how long after the projectile is launched the ball must be released.    The depth of below the directrix is Falling from rest through takes a time with , so The ball must therefore be released seconds after the projectile is launched.      Show that at the instant of the collision the two objects have exactly the same speed.    By , a projectile at depth below its directrix has speed . The ball starts from rest on the directrix and has fallen the same depth , so its speed is The two are equal. This is not a coincidence of our particular choice of : the projectile always carries exactly the speed it would have gained by falling freely from the directrix, and the ball is doing precisely that fall. Wherever on the path we arrange the collision, the two objects meet with the same speed, here Their directions of course differ: the ball moves straight down, while the projectile moves down and forward at the angle of .      Is always positive? Find the elevations for which the ball is released after the projectile is launched, and explain what a negative would mean.    Requiring means and squaring gives , that is For flatter launches the required release time is negative: the ball would have to be dropped before the projectile is fired, because a shallow trajectory reaches its (low) half-height point sooner than the ball can fall the long way down from the directrix.      puts the whole scenario in motion: the projectile rises to , the ball is released from at the time , the two meet at , and the velocity arrows there have the same length.     Animation: the projectile and the ball, released from rest on the directrix, collide at half of the maximum height with equal speeds.        *A Parabolic Antenna    Starred problem. This one is for the interested reader. It will not be examined.  A parabolic antenna has the shape of a paraboloid of revolution: it is created by rotating part of a parabola around its axis. By the reflection property, all signals arriving parallel to the axis are concentrated at the focus after reflecting off the dish, so that is where the receiver is mounted. The axial cross-section of the dish is described by two measurements: the diameter  of the dish and its depth  . Placing the vertex at the origin with the dish opening upward, the cross-section is the parabola , and the rim passes through the points .  Consider a dish antenna with diameter cm and depth cm, suitable for the amateur radio band at GHz.   Cross-section of the parabolic antenna: diameter , depth , focus , and opening angle .    A parabola opening upward with vertex at the origin. The rim points at (minus d over 2, h) and (d over 2, h) are joined by a horizontal double arrow labeled d. A vertical double arrow labeled h shows the depth from the rim down to the axis level. The focus F(0,p) lies on the y axis above the rim, and two segments run from the focus to the rim points, enclosing the opening angle two phi.     d = 120  h = 20.3  p = d^2\/(16*h)  f(x) = x^2\/(4*p)        2\\varphi    d   h   \\left(-\\tfrac{d}{2},\\,h\\right)    \\left(\\tfrac{d}{2},\\,h\\right)    F(0,p)                        Determine the optimal location for the receiver, that is, find the distance from the vertex of the dish to the focus.    The receiver must sit at the focus . The rim point lies on the parabola , so   The receiver should be mounted on the axis about cm above the vertex of the dish. Note that here, so the focus sits above the rim of this shallow dish.      Find the quadratic function (explicit form) that describes the curvature of the dish, and graph it (for example, in GeoGebra or Desmos).    Solving for with gives   The graph captures the true curvature of the dish provided both axes use the same scale.      The opening angle  of the dish is the angle at which the two edges of the rim are seen from the focus. Compute it.    The focus , the point , and the rim point form a right triangle with legs (vertical) and (horizontal), and is the angle at the focus. Hence    The right triangle used to compute the half opening angle : legs and .    The same parabola and focus as before, with a red right triangle drawn from the focus: a vertical leg of length p minus h down to the rim level, a horizontal leg of length d over 2 out to the right rim point, and the segment from the focus to the rim point as hypotenuse. The angle phi at the focus is marked.     d = 120  h = 20.3  p = d^2\/(16*h)  f(x) = x^2\/(4*p)            \\varphi   p-h  d\/2   h   \\left(-\\tfrac{d}{2},\\,h\\right)    \\left(\\tfrac{d}{2},\\,h\\right)    F(0,p)                    The opening angle of the dish is .     "
},
{
  "id": "ex-3d-describe-more",
  "level": "2",
  "url": "worksheet-review-problems-2.html#ex-3d-describe-more",
  "type": "Worksheet Exercise",
  "number": "5.10.1",
  "title": "Describing More Equations and Inequalities Geometrically.",
  "body": " Describing More Equations and Inequalities Geometrically   Describe the geometrical meaning of the following equalities and inequalities.              A. This is the set of all points whose -coordinate equals , that is . Both and are unrestricted, so it is a plane parallel to the -plane, sitting two units to the negative side of it, shown in .   Part A : the plane , parallel to the -plane.    A shaded rectangle parallel to the x z plane, offset from it in the negative y direction, representing the plane y equals negative two.       B. This is the intersection of the two planes and , which is a line. Only is unrestricted, so the line is parallel to the -axis and passes through the point , as shown in .   Part B : the planes and meet in a line parallel to the -axis, highlighted in red.    Two shaded planes, one for y equals negative two and one for z equals one, crossing each other. Their intersection is a red line parallel to the x axis.       C. Comparing with the standard equation of a sphere, this is the sphere of radius centered at . Note the center lies in the -plane, and since the radius is the sphere reaches from up to , as shown in .   Part C : the sphere , of radius centered at .    A shaded sphere of radius three, offset from the origin toward the point two, negative one, zero, with a dotted segment from the origin to its center and a dashed ellipse marking its equator.       D. Replacing the equality by gives the solid ball: every point whose distance from is at most . The extra condition keeps only the points on one side of the plane . That plane passes through the center of the ball, so exactly half of the ball survives: the region is a solid half-ball of radius , whose flat face is the disk of radius cut out of the plane , shown in .   Part D : the half-ball of radius centered at , cut by the condition , a plane through its center.    A shaded hemisphere sitting above a flat disk face at the plane y equals negative one, offset from the origin toward the point two, negative one, zero, with a dotted segment from the origin to the center of the disk.       E. In the -plane, is a circle of radius centered at the origin. In space is unrestricted, so the equation represents an infinitely long cylinder of radius whose axis is the -axis. Had the missing variable been instead, the axis would have been the -axis: the axis of the cylinder is always the axis of the variable that does not appear. The left half of shows this cylinder.   F. The extra condition cuts the cylinder of part E down to a piece of length , running from the circle in the plane to the circle in the plane , as on the right of . It is a tube, not a solid: the two end disks are not included, since the equation forces exactly.   Parts E and F . On the left, the infinite cylinder , whose axis is the -axis; the dashed lines indicate that it continues without bound in both directions. On the right, the same cylinder cut down to .    Two pictures side by side. On the left, a tube of radius two lying along the x axis, with dashed lines continuing past both ends to show that it is unbounded. On the right, the same tube cut off by the plane x equals zero at one end and the plane x equals five at the other, leaving a piece of length five with open ends.       G. The condition says nothing about , so whenever a point satisfies it, so does the whole vertical line through that point. In the -plane the equation describes a line through the origin, and sweeping that line vertically gives a plane: the plane containing the -axis that cuts the -plane along the line , shown in . It is not parallel to any coordinate plane, unlike part A .   Part G : the plane . It contains the -axis and meets the -plane in the line , drawn in red.    A shaded plane standing vertically and cutting diagonally through the first and third octants. It contains the z axis, and the red line where it meets the horizontal x y plane runs diagonally between the x and y axes.       "
},
{
  "id": "ex-3d-cylinder-plane-solid",
  "level": "2",
  "url": "worksheet-review-problems-2.html#ex-3d-cylinder-plane-solid",
  "type": "Worksheet Exercise",
  "number": "5.10.2",
  "title": "A Solid Bounded by a Cylinder and a Plane.",
  "body": " A Solid Bounded by a Cylinder and a Plane   Consider the solid region bounded by the three surfaces restricted to . Describe each of the three bounding surfaces, and describe the solid region they enclose.    The equation is missing , so it is the infinite cylinder of radius whose axis is the -axis. The equation is the -plane, and is a plane tilted with respect to all three coordinate axes.  Solving the third equation for gives . Over the disk enclosed by the cylinder, this height stays positive: the largest value of on that disk is , attained in the direction , so throughout the disk. The tilted plane therefore never dips below the -plane over the region enclosed by the cylinder.  The solid is the piece of the solid cylinder lying between the flat base and the slanted lid : an oblique, truncated cylinder whose base is the disk of radius in the -plane and whose slanted top is an ellipse, shown in .   The solid bounded by , the cylinder , and the tilted plane . The disk in the -plane is the flat base, and the plane, hatched in pink, cuts the cylinder in an ellipse that forms the slanted top.    A cylinder of radius two centered on the z axis, standing on a shaded disk in the x y plane. The cylinder is sliced off at a slant by a tilted plane, hatched in pink, that meets it in an ellipse forming the top of the solid.       "
},
{
  "id": "pp-10",
  "level": "2",
  "url": "worksheet-review-problems-2.html#pp-10",
  "type": "Worksheet Exercise",
  "number": "5.10.3",
  "title": "",
  "body": "  The vectors , and have their tails at the origin. Find the value of that will make their heads collinear.  Three points are collinear when they all lie on one straight line. Two points always do, so the condition is a condition on the third: it has to lie on the line already determined by the other two.    The heads are the points , , and , and we want all three on a single line. Two of them are already given, so the line is fixed: the line through the first two has slope For to lie on that same line, the slope from to must also be :   Equivalently, in vector language: the three heads are collinear exactly when the displacement vectors between them are parallel. Here and , and these are parallel exactly when , that is , giving again.   "
},
{
  "id": "m2b-1a",
  "level": "2",
  "url": "worksheet-review-problems-2.html#m2b-1a",
  "type": "Worksheet Exercise",
  "number": "5.10.4",
  "title": "",
  "body": "  Two vectors and are drawn with a common tail; points up and to the right, points up and to the left, and the angle between them is slightly larger than a right angle. Sketch and clearly label a diagram showing , , and .    To make the picture concrete let us take and , which have roughly the directions described. Everything below is a statement about the geometry , so the same picture is correct for any pair of vectors in that configuration.  The difference is the vector that, added to , gives . So when and are drawn from a common tail, is the arrow that runs from the tip of   to the tip of  . (Here it is .) It is easy to get this backwards; the check is that . See .    runs from the tip of to the tip of .    A blue arrow u points up and to the right and a green arrow v points up and to the left from a common tail. An orange arrow runs from the tip of u to the tip of v, representing v minus u.          \\vec u    \\vec v    \\vec v-\\vec u                "
},
{
  "id": "pp-11",
  "level": "2",
  "url": "worksheet-review-problems-2.html#pp-11",
  "type": "Worksheet Exercise",
  "number": "5.10.5",
  "title": "",
  "body": "  Find the projection of on .    With and , so The negative scalar tells us the projection points opposite to , i.e. the angle between and is obtuse.   "
},
{
  "id": "m2a-1",
  "level": "2",
  "url": "worksheet-review-problems-2.html#m2a-1",
  "type": "Worksheet Exercise",
  "number": "5.10.6",
  "title": "",
  "body": "  Let be the vector from to .   Find a non-zero unit vector that is orthogonal to .    Find the angle between and .       First,    (a) We need any non-zero with . Writing , the condition is This is one equation in three unknowns, so there are infinitely many answers; we just pick a convenient one. Taking gives , so , works: Finally we normalize:    (b) With we have Therefore so The angle is slightly less than a right angle, which matches the fact that the dot product is positive but small.   "
},
{
  "id": "m2a-3",
  "level": "2",
  "url": "worksheet-review-problems-2.html#m2a-3",
  "type": "Worksheet Exercise",
  "number": "5.10.7",
  "title": "",
  "body": "  Let and . Find an equation for the set of all points such that is orthogonal to . Then sketch the resulting surface in three dimensions.    The two vectors are   Orthogonality means the dot product vanishes:   Now complete the square in and in :   This is the sphere of radius centred at . That centre is exactly the midpoint of and , and the radius is exactly half of . This is the three-dimensional version of the familiar fact from plane geometry: the points from which a given segment subtends a right angle form the circle having that segment as a diameter. See .   The set of points with is the sphere having as a diameter, namely .    A sphere in three dimensional space with the segment from A at zero, zero, one to B at zero, two, three drawn as a diameter. A point P is marked on the sphere and the two segments from P to A and from P to B meet at a right angle.       "
},
{
  "id": "m2b-1b",
  "level": "2",
  "url": "worksheet-review-problems-2.html#m2b-1b",
  "type": "Worksheet Exercise",
  "number": "5.10.8",
  "title": "",
  "body": "  Two vectors and are drawn with a common tail; points up and to the right, points up and to the left, and the angle between them is slightly larger than a right angle. Sketch and clearly label a diagram showing , , and .    To make the picture concrete let us take and , which have roughly the directions described. Everything below is a statement about the geometry , so the same picture is correct for any pair of vectors in that configuration.  The projection of onto is the shadow that casts on the line through , obtained by dropping a perpendicular from the tip of to that line. Algebraically, Because the angle between and is obtuse , the dot product is negative and the projection points in the direction opposite to . This is the feature of the picture the problem is testing. See .   Since the angle between and is obtuse, points opposite to .    A blue arrow u points up and to the right and a green arrow v points up and to the left from a common tail. A short dark red arrow along the line of u points backwards, away from u, with a dashed perpendicular from the tip of v, representing the projection of v onto u.            \\vec u    \\vec v    \\operatorname{proj}_{\\vec u}\\vec v                "
},
{
  "id": "dp-norms-geometry",
  "level": "2",
  "url": "worksheet-review-problems-2.html#dp-norms-geometry",
  "type": "Worksheet Exercise",
  "number": "5.10.9",
  "title": "",
  "body": "  Suppose and are non-zero vectors satisfying and Without finding the coordinates of either vector:   Compute .    Find .    Find the angle between and .    Determine whether the angle is acute, right, or obtuse.       The whole problem rests on one idea: the square of a length is a dot product, . Expanding with the distributive property, These two identities are the algebraic form of the parallelogram in : the diagonals of the parallelogram built on and are and .   (a) Subtracting the second identity from the first makes the and terms cancel, leaving only the dot product: Substituting the two given lengths, and therefore .  It is worth pausing to check that the data are consistent. Adding the two identities instead of subtracting gives the parallelogram law, and indeed , exactly as it should be.   (b) We are told and , so A length is never negative, so .   (c) For non-zero vectors, , so and therefore    (d) Since and the lengths are positive, . Hence and the angle is obtuse . Notice that we could have answered this part immediately after part (a), without knowing either length: the sign of the dot product already decides the type of angle.   The parallelogram built on and . Its diagonals are , of length , and , of length . One short diagonal together with one long one forces the angle between the sides to be obtuse.    A parallelogram with two vectors u and v drawn from a common corner, showing the short diagonal u plus v and the long diagonal u minus v, with an obtuse angle marked between u and v.             \\theta    \\mathbf u,\\ \\|\\mathbf u\\| = 7    \\mathbf v,\\ \\|\\mathbf v\\| = 4\\sqrt3    \\mathbf u+\\mathbf v,\\ \\text{length } 5    \\mathbf u-\\mathbf v,\\ \\text{length } 13                  A remark on the data. The two diagonal lengths by themselves already determine , and the condition then follows automatically from the parallelogram law. So the individual lengths are not pinned down by that data alone: the pair , fits equally well and gives the same angle, while other splits of give different angles. This is why the extra condition is needed for parts (b) and (c).   "
},
{
  "id": "pp-13",
  "level": "2",
  "url": "worksheet-review-problems-2.html#pp-13",
  "type": "Worksheet Exercise",
  "number": "5.10.10",
  "title": "",
  "body": "     Find the area of the triangle with vertices , , .    Find the equation of the plane containing the triangle.       Take as the base vertex and form two edge vectors: Their cross product is    The magnitude of the cross product is the area of the parallelogram spanned by and , so the triangle has half that area:     The cross product is normal to the plane, so the plane has the form . Substituting the point gives , hence       "
},
{
  "id": "m2b-1c",
  "level": "2",
  "url": "worksheet-review-problems-2.html#m2b-1c",
  "type": "Worksheet Exercise",
  "number": "5.10.11",
  "title": "",
  "body": "  Two vectors and are drawn with a common tail; points up and to the right, points up and to the left, and the angle between them is slightly larger than a right angle. Sketch and clearly label a diagram showing , , and .    To make the picture concrete let us take and , which have roughly the directions described. Everything below is a statement about the geometry , so the same picture is correct for any pair of vectors in that configuration.  The cross product is perpendicular to both, hence perpendicular to the page. The right-hand rule (curl the fingers of the right hand from towards through the smaller angle) shows that it points out of the page , which we draw as a circle with a dot in it. Indeed, treating the vectors as lying in the -plane, and the -component is positive. Its length, , is the area of the parallelogram spanned by and . See .    points out of the page, drawn as a circle with a dot at its centre.    A blue arrow u points up and to the right and a green arrow v points up and to the left from a common tail. A circle with a dot at its centre represents u cross v, a vector pointing out of the page.           \\vec u    \\vec v    \\vec u\\times\\vec v                "
},
{
  "id": "pp-19",
  "level": "2",
  "url": "worksheet-review-problems-2.html#pp-19",
  "type": "Worksheet Exercise",
  "number": "5.10.12",
  "title": "",
  "body": "  Consider the curve of intersection of the surfaces and .   Parametrize the curve.    Find the projection of the curve onto the -plane, and give a Cartesian equation for it.        (a) The first surface does not involve ; dividing by , which is an ellipse in the -plane with semi-axes (in ) and (in ). It is parametrized by , . The second surface simply forces , so    (b) Projecting onto the -plane just means forgetting the -coordinate, so the projected curve is parametrized by the first two components alone, To turn that into a Cartesian equation, eliminate with : The shadow is an ellipse in the -plane with semi-axes in the -direction and in the -direction. This is the same ellipse we started from in the -plane, which is no accident: the plane carries the -coordinate over to the -coordinate unchanged.   "
},
{
  "id": "rw23-6",
  "level": "2",
  "url": "worksheet-review-problems-2.html#rw23-6",
  "type": "Worksheet Exercise",
  "number": "5.10.13",
  "title": "",
  "body": "  Find the intersection of the line and the plane .    The parametric equations of the line are Substituting into the equation of the plane, and , , . The intersection is the point .   "
},
{
  "id": "rw17-5",
  "level": "2",
  "url": "worksheet-review-problems-2.html#rw17-5",
  "type": "Worksheet Exercise",
  "number": "5.10.14",
  "title": "",
  "body": "  Find the distance between the two planes     Dividing the second equation by gives , so both planes have the same normal vector and are therefore parallel . (They are distinct, since .)  Pick any point on the first plane, say , and any point on the second, say . Then , and the distance between the planes is the length of the projection of onto :    "
},
{
  "id": "pp-12",
  "level": "2",
  "url": "worksheet-review-problems-2.html#pp-12",
  "type": "Worksheet Exercise",
  "number": "5.10.15",
  "title": "",
  "body": "  Find the angle between the planes and .    The angle between two planes equals the angle between their normal vectors, and : so .   "
},
{
  "id": "pp-14",
  "level": "2",
  "url": "worksheet-review-problems-2.html#pp-14",
  "type": "Worksheet Exercise",
  "number": "5.10.16",
  "title": "",
  "body": "  There is a line parametrized by , , . The line passes through some point whose -coordinate is . Find an equation for the plane through normal to .    First locate . Setting , so and , i.e. .  A plane normal to has the direction vector of as its normal vector, . Therefore the plane is    "
},
{
  "id": "m2a-4",
  "level": "2",
  "url": "worksheet-review-problems-2.html#m2a-4",
  "type": "Worksheet Exercise",
  "number": "5.10.17",
  "title": "",
  "body": "  A surveyor determines that the three points all lie on a flat surface .   Find the point of that is closest to the point .    Find parametric equations for a line that passes through , never crosses , and satisfies .        Finding the plane. Two vectors lying in are A normal vector is their cross product: Note , which will be convenient. Using the point , the plane is (Check: gives and gives .)   (a) The closest point of a plane to a given point is the foot of the perpendicular from , which we reach by moving from in the direction of the normal. So consider and find the value of for which this point lies on : Therefore the closest point is (Check: .) Incidentally, the distance from to is . See .   Schematic picture of . From we travel along the normal direction until we hit , arriving at . Any line through whose direction is perpendicular to stays parallel to and never meets it.    A tilted plane W drawn as a parallelogram, with the point Q below it. A normal arrow runs from Q up to the foot of the perpendicular on the plane, and a second line through Q is drawn parallel to the plane, never meeting it.       (b) A line never crosses the plane exactly when it is parallel to and does not lie in it. Since is not on (we saw ), we only need the direction vector to be perpendicular to the normal:   The extra requirement forces the two lines and to agree for all , which happens exactly when . Substituting , Choosing and gives , and the line is Indeed for every , and , so the line is parallel to and, starting from a point off , never reaches it.   "
},
{
  "id": "rs-mc-vector-identity",
  "level": "2",
  "url": "worksheet-review-problems-2.html#rs-mc-vector-identity",
  "type": "Worksheet Exercise",
  "number": "5.10.18",
  "title": "Which Identity Fails?",
  "body": " Which Identity Fails?   Exactly one of the following is not valid for all vectors in . Which one?         This one is valid. Both sides equal the determinant with rows , so the dot and the cross may be interchanged.         Correct — the cross product is not associative . Take and . Then The left side lies in the plane of and ; the right side lies in the plane of and . There is no reason for those to agree.         This one is valid — the cross product is distributive over addition. (It is only associativity that fails.)         This one is valid: it is the BAC-CAB triple product expansion. It looks the most exotic of the four, which is exactly why it is worth remembering that it is true.     "
},
{
  "id": "rs-fillin-skew-lines",
  "level": "2",
  "url": "worksheet-review-problems-2.html#rs-fillin-skew-lines",
  "type": "Worksheet Exercise",
  "number": "5.10.19",
  "title": "Distance Between Skew Lines.",
  "body": " Distance Between Skew Lines   Consider the two lines They are skew. Let be the direction vectors and let join a point of to a point of .  The absolute value of the scalar triple product equals .  The distance between the two lines, to three decimal places, is .      Correct.     Nearly — the triple product itself is , but the question asks for its absolute value .       Correct.     That is , the denominator . You still need to divide the triple product by it.      You appear to have divided by rather than by .       The vector is perpendicular to both lines, so the distance is the length of the projection of onto it: .    With and , Taking ,    "
},
{
  "id": "rs-parsons-no-work",
  "level": "2",
  "url": "worksheet-review-problems-2.html#rs-parsons-no-work",
  "type": "Worksheet Exercise",
  "number": "5.10.20",
  "title": "*Why a Magnetic Field Cannot Change a Particle’s Speed.",
  "body": " *Why a Magnetic Field Cannot Change a Particle's Speed    Starred problem. This one is for the interested reader. It will not be examined.  Arrange the steps below into a correct proof that the magnetic force does no work, and therefore that a charged particle in a magnetic field moves at constant speed.      Let a particle of mass and charge move with velocity through a magnetic field .    The force on the particle is .    By definition, a cross product is perpendicular to both of its factors, so is perpendicular to .    Hence .    The kinetic energy satisfies .    Therefore , so is constant: the field changes the particle's direction but never its speed.    "
},
{
  "id": "ex-cross-circular-motion",
  "level": "2",
  "url": "worksheet-review-problems-2.html#ex-cross-circular-motion",
  "type": "Worksheet Exercise",
  "number": "5.10.21",
  "title": "*Circular Motion from a Perpendicular Force.",
  "body": " *Circular Motion from a Perpendicular Force    Starred problem. This one is for the interested reader. It will not be examined.  Through this guided exercise, we prove that a force of constant magnitude that always points perpendicular to the velocity drives the particle around a circle. We then apply it to a charged particle in a magnetic field.  Both of the products you have met so far appear, and they do genuinely different jobs. Watch for them:   the dot product is used, through , to determine whether the speed of a particle acted upon by a perpendicular force can change,    the cross product is used to determine the direction and magnitude of the force that keeps a charged particle moving in a uniform magnetic field.         A particle of mass moves under a force of constant magnitude that is always perpendicular to its velocity . Show that the particle's speed is constant.    Since is perpendicular to , we have   Now consider the square of the speed, . Using the product rule for the dot product The product rule holds for the dot product just as it does for ordinary multiplication: . Taking makes the two terms equal, which gives the step used here, . and then Newton's second law , So never changes, and hence neither does the speed .   Why the dot product is the right tool here. The quantity is the rate at which the force does work on the particle. A force with a forward component speeds the particle up; a force with a backward component slows it down. Only the part of lying along can change the speed, and the dot product is exactly the mathematical tool that isolates that part. When it vanishes, can only change the direction of the velocity but not its magnitude, and so can only turn the particle, while the speed remains constant. See .   Only the component of along can change the speed. On the left that component is non-zero, so the particle speeds up; on the right , the component is zero, and the speed cannot change.    Two panels. In the left panel a force arrow leans forward over the direction of motion and its component along the velocity is drawn in green, so the dot product is non-zero and the speed changes. In the right panel the force is perpendicular to the velocity, marked with a right angle, so it has no component along the velocity, the dot product is zero, and the speed stays constant.     pathA(t) = (t, 0.09*t^2)  pathB(t) = (t + 9, 0.09*t^2)          \\vec v  \\vec F   \\text{component along }\\vec v    \\vec F\\cdot\\vec v \\ne 0 \\;\\Rightarrow\\; \\text{speed changes}         \\vec v  \\vec F   \\text{no component along }\\vec v    \\vec F\\cdot\\vec v = 0 \\;\\Rightarrow\\; \\text{speed constant}                    During a short time interval , show that the direction of the velocity turns through the angle (Hint: draw the two velocity vectors, which have equal length, from a common tail.)    By the previous task the velocity never changes length; it only swings around. So and are two vectors of the same length , separated by the small angle we are after. Drawn from a common tail they form an isosceles triangle whose third side is , as in .  The tips of the two vectors both lie on a circle of radius . The straight side is the chord cutting off the arc of angle on that circle, and for a small angle a chord is very nearly the arc it subtends:   On the other hand Newton's second law over the short interval gives Equating the two expressions for , which is what we wanted. Notice the rate of turning is a constant , since , and all are: the particle swings around at a steady angular rate.   The two velocities have equal length (dashed arc), so the triangle is isosceles and the chord has length .    Two velocity arrows of equal length v are drawn from a common tail, separated by a small angle delta theta, with a dashed circular arc of radius v joining their tips to show the lengths are equal. A third arrow, delta v, runs from the first tip to the second; its length is about v times delta theta.             \\Delta\\theta    \\vec v(t)    \\vec v(t+\\Delta t)    \\Delta\\vec v    v  v   \\text{equal lengths} \\;\\Rightarrow\\; \\|\\Delta\\vec v\\| \\approx v\\,\\Delta\\theta    \\text{Newton:}\\; \\|\\Delta\\vec v\\| = \\tfrac{F}{m}\\Delta t \\;\\Rightarrow\\; \\Delta\\theta = \\tfrac{F}{mv}\\Delta t                     Combine with the arc-length formula to prove that     In time the particle covers the arc length . If that arc bends through the angle , then the radius of the arc is defined by . Solving for and substituting both expressions,       Conclude that the trajectory is a circle.    The quantity is built from , and , every one of which is constant — because of the first task, and by hypothesis. So the path bends through equal angles over equal arc lengths, everywhere along the trajectory: its radius of curvature is the same constant at every point.  A plane curve with constant radius of curvature is a circle. Concretely, the centre of the turn always lies a fixed distance from the particle in the direction of .   The velocity is tangent to the circle and the force points straight at the centre. Equal arcs subtend equal angles , and the ratio of the two is the constant radius .    A circle of radius R centred at O. At a point on the circle the velocity arrow is tangent and the force arrow points from the particle straight in toward the centre, meeting the velocity at a right angle. Two dashed radii mark a small angle delta theta at the centre, and the arc between them, of length delta s equals R delta theta, is highlighted.           \\Delta\\theta          O  R  \\vec v  \\vec F   \\Delta s = R\\,\\Delta\\theta    \\Delta s = v\\,\\Delta t \\quad\\text{and}\\quad \\Delta\\theta = \\tfrac{F}{mv}\\Delta t    \\Rightarrow\\;\\; R = \\dfrac{\\Delta s}{\\Delta\\theta} = \\dfrac{mv^2}{F} \\;\\;\\text{— a constant}                       A particle of charge enters a uniform magnetic field with its velocity perpendicular to the field. The magnetic force is Show that this force has magnitude .    The length of a cross product is , where is the angle between and . Here the velocity is perpendicular to the field, so and . Therefore Since is constant (we are about to confirm this) and is uniform, this magnitude is constant — the first hypothesis of part .      Explain why this force is always perpendicular to the velocity — not just at the initial instant, but at every moment of the motion.    This is the defining property of the cross product: is perpendicular to both factors, whatever they happen to be. So is perpendicular to automatically, at every instant, with no computation and no special assumption about where the particle is or which way it is heading.  If you would like it verified rather than quoted, the dot product does it in one line. Two facts are doing the work. First, the scalar triple product equals the determinant whose rows are , and . Second, a determinant with two equal rows is zero, since interchanging those two rows both leaves the determinant unchanged and reverses its sign. Taking ,   So such a magnetic field can never change the speed of a charged particle, no matter how strong it is. Here the magnetic force does no work and it solely changes the direction of the velocity.      Deduce that the particle moves in a circle, and find the radius of that circle.    The previous two tasks establish exactly the two hypotheses of part : the magnetic force has constant magnitude , and it is always perpendicular to the velocity. The argument of parts – therefore applies verbatim, and the particle travels in a circle at constant speed.  For the radius, put into : Equivalently, the magnetic force supplies precisely the inward force that circular motion demands: See . Faster particles and heavier particles travel on wider circles; stronger fields and larger charges wind them tighter.   A positive charge in a uniform field directed into the page. The force is perpendicular to automatically, so it never changes the speed — it only bends the path into a circle of radius .    A uniform magnetic field into the page, shown as a grid of small crosses. A positive charge travels counter-clockwise around a circle of radius r centred at O. At the rightmost point of the circle its velocity points straight up, tangent to the circle, and the magnetic force q v cross B points straight in toward the centre, at a right angle to the velocity.       \\times  \\times  \\times  \\times  \\times  \\times  \\times  \\times  \\times  \\times  \\times  \\times  \\times  \\times  \\times  \\times  \\times  \\times             O  r  \\vec v  \\vec F  q>0   \\vec B \\text{ into the page}    \\vec F = q\\,\\vec v\\times\\vec B \\;\\Rightarrow\\; \\|\\vec F\\| = |q|vB, \\;\\; \\vec F\\perp\\vec v \\text{ automatically}    |q|vB = \\dfrac{mv^2}{r} \\;\\;\\Longrightarrow\\;\\; r = \\dfrac{mv}{|q|B}                    "
},
{
  "id": "exercise-velocity-direction",
  "level": "2",
  "url": "worksheet-review-problems-2.html#exercise-velocity-direction",
  "type": "Worksheet Exercise",
  "number": "5.10.22",
  "title": "*Speed and direction of a projectile.",
  "body": " *Speed and direction of a projectile    Starred problem. This one is for the interested reader. It will not be examined.  A particle is projected from with speed at an elevation to the horizontal, as in . At time it is at the point , moving with speed in a direction making an angle with the horizontal. Show that and    A particle projected from with speed at elevation . At the point reached after time , the velocity is tangent to the path and makes an angle with the horizontal; is the depth of below the directrix.      f(x) = 0.2*x*(8 - x)      \\text{directrix}      h    \\theta  v_0     v\\cos\\phi  v\\sin\\phi    \\phi  v     O  P                         Take the origin at with horizontal and vertical axes. The coordinates of at time are The horizontal and vertical components of the velocity are the time derivatives of these, so Squaring and adding eliminates : which gives the speed at time . Dividing the vertical component by the horizontal component gives the direction, that is, .   "
},
{
  "id": "exercise-directrix-freefall",
  "level": "2",
  "url": "worksheet-review-problems-2.html#exercise-directrix-freefall",
  "type": "Worksheet Exercise",
  "number": "5.10.23",
  "title": "*Free fall from the directrix.",
  "body": " *Free fall from the directrix    Starred problem. This one is for the interested reader. It will not be examined.  The directrix of the parabolic path is the horizontal line at height above . Using the previous exercise, show that the speed of the particle at is equal to the speed it would acquire by falling freely from the level of the directrix down to . That is, if denotes the depth of below the directrix (see ), then .    From the previous exercise, since is the height of . Writing this as and recognizing as the height of the directrix above , the quantity is exactly the depth of below the directrix. Hence , the square of the speed gained by falling freely through the height .   "
},
{
  "id": "exercise-collision-directrix",
  "level": "2",
  "url": "worksheet-review-problems-2.html#exercise-collision-directrix",
  "type": "Worksheet Exercise",
  "number": "5.10.24",
  "title": "*A collision on the directrix.",
  "body": " *A collision on the directrix    Starred problem. This one is for the interested reader. It will not be examined.  Two objects move under gravity. The first is the projectile of the two previous exercises: launched from with speed at an elevation to the horizontal. The second is a ball released from rest at a point on the directrix, the horizontal line at height above . We want the two to collide at the moment the projectile is at half of its maximum height, on the way down . See .   The projectile reaches half of its maximum height at the point on the way down. The ball is released from rest at the point vertically above on the directrix, and falls the depth to meet it.     f(x) = 0.55*x*(8 - x)  C = (6.83, 4.4)      \\text{directrix } y = \\frac{v_0^2}{2g}     \\text{projectile}      H  \\frac{H}{2}       h   B  C  O                   Show that the projectile is at half of its maximum height at the two times and say which of these is on the descending branch.    The vertical motion is . It is greatest when , that is at , which gives the maximum height Setting gives the quadratic equation whose discriminant is . Hence These straddle the apex time symmetrically, as they must. The descending crossing is the later one,       Find the point on the directrix from which the ball must be released.    Released from rest, the ball has no horizontal velocity, so it falls along a vertical line: must be directly above the collision point . The projectile's horizontal coordinate at time is so the release point is In terms of the range this is comfortably past the apex at and short of the landing point, as shows.      Find how long after the projectile is launched the ball must be released.    The depth of below the directrix is Falling from rest through takes a time with , so The ball must therefore be released seconds after the projectile is launched.      Show that at the instant of the collision the two objects have exactly the same speed.    By , a projectile at depth below its directrix has speed . The ball starts from rest on the directrix and has fallen the same depth , so its speed is The two are equal. This is not a coincidence of our particular choice of : the projectile always carries exactly the speed it would have gained by falling freely from the directrix, and the ball is doing precisely that fall. Wherever on the path we arrange the collision, the two objects meet with the same speed, here Their directions of course differ: the ball moves straight down, while the projectile moves down and forward at the angle of .      Is always positive? Find the elevations for which the ball is released after the projectile is launched, and explain what a negative would mean.    Requiring means and squaring gives , that is For flatter launches the required release time is negative: the ball would have to be dropped before the projectile is fired, because a shallow trajectory reaches its (low) half-height point sooner than the ball can fall the long way down from the directrix.      puts the whole scenario in motion: the projectile rises to , the ball is released from at the time , the two meet at , and the velocity arrows there have the same length.     Animation: the projectile and the ball, released from rest on the directrix, collide at half of the maximum height with equal speeds.      "
},
{
  "id": "exer-parabolic-antenna",
  "level": "2",
  "url": "worksheet-review-problems-2.html#exer-parabolic-antenna",
  "type": "Worksheet Exercise",
  "number": "5.10.25",
  "title": "*A Parabolic Antenna.",
  "body": " *A Parabolic Antenna    Starred problem. This one is for the interested reader. It will not be examined.  A parabolic antenna has the shape of a paraboloid of revolution: it is created by rotating part of a parabola around its axis. By the reflection property, all signals arriving parallel to the axis are concentrated at the focus after reflecting off the dish, so that is where the receiver is mounted. The axial cross-section of the dish is described by two measurements: the diameter  of the dish and its depth  . Placing the vertex at the origin with the dish opening upward, the cross-section is the parabola , and the rim passes through the points .  Consider a dish antenna with diameter cm and depth cm, suitable for the amateur radio band at GHz.   Cross-section of the parabolic antenna: diameter , depth , focus , and opening angle .    A parabola opening upward with vertex at the origin. The rim points at (minus d over 2, h) and (d over 2, h) are joined by a horizontal double arrow labeled d. A vertical double arrow labeled h shows the depth from the rim down to the axis level. The focus F(0,p) lies on the y axis above the rim, and two segments run from the focus to the rim points, enclosing the opening angle two phi.     d = 120  h = 20.3  p = d^2\/(16*h)  f(x) = x^2\/(4*p)        2\\varphi    d   h   \\left(-\\tfrac{d}{2},\\,h\\right)    \\left(\\tfrac{d}{2},\\,h\\right)    F(0,p)                        Determine the optimal location for the receiver, that is, find the distance from the vertex of the dish to the focus.    The receiver must sit at the focus . The rim point lies on the parabola , so   The receiver should be mounted on the axis about cm above the vertex of the dish. Note that here, so the focus sits above the rim of this shallow dish.      Find the quadratic function (explicit form) that describes the curvature of the dish, and graph it (for example, in GeoGebra or Desmos).    Solving for with gives   The graph captures the true curvature of the dish provided both axes use the same scale.      The opening angle  of the dish is the angle at which the two edges of the rim are seen from the focus. Compute it.    The focus , the point , and the rim point form a right triangle with legs (vertical) and (horizontal), and is the angle at the focus. Hence    The right triangle used to compute the half opening angle : legs and .    The same parabola and focus as before, with a red right triangle drawn from the focus: a vertical leg of length p minus h down to the rim level, a horizontal leg of length d over 2 out to the right rim point, and the segment from the focus to the rim point as hypotenuse. The angle phi at the focus is marked.     d = 120  h = 20.3  p = d^2\/(16*h)  f(x) = x^2\/(4*p)            \\varphi   p-h  d\/2   h   \\left(-\\tfrac{d}{2},\\,h\\right)    \\left(\\tfrac{d}{2},\\,h\\right)    F(0,p)                    The opening angle of the dish is .    "
},
{
  "id": "worksheet-sample-past-exam-2",
  "level": "1",
  "url": "worksheet-sample-past-exam-2.html",
  "type": "Worksheet",
  "number": "5.11",
  "title": "Sample Past Exam 2",
  "body": " Sample Past Exam 2   A sample past exam, with worked solutions. It was a 65-minute, closed-book exam: no aids of their own (formula sheets, notes, phones, tablets, smart watches or similar) were permitted, and students were asked to write their work in a neat and organized format and to fully justify every step. Try the exam under the same conditions before you look at the solutions. The topics it covers, with links to the notes:                  Compute the vector whose tail and tip are at and , respectively.     and       Find a vector that points in the opposite direction to (see part (a)) and whose length is triple the length of .    Opposite direction and three times as long: (check: ).      Find the unit vector in the direction of (see part (b)).     Therefore Note that points opposite to .        Consider the two vectors and . Write the vector as the sum of two vectors, one of which is parallel to and the other one is perpendicular to it.     Then Check: . Hence        Parametrize the following curves.     The quarter-ellipse from to centered at the origin.    The ellipse is , so Check: gives and gives .   The ellipse with semi-axes 2 and 3 centered at the origin, dashed, with the quarter from (0,3) counterclockwise to (minus 2,0) drawn solid with an arrow.        The circle of radius 3 centered at , traced once clockwise starting at .     . A minus sign on the sine term makes the motion clockwise: Check: gives ; gives , so the point moves down first (clockwise).   The circle of radius 3 centered at (minus 1,2), with the starting point (2,2) marked and an arrow showing the clockwise direction of motion.        The line segment from to .     i.e. Check: gives and gives .        Consider an ellipse whose center is at the origin. Assume that it has foci  and , and suppose that the length of its minor axis is 6. Assume that the major axis is in the -direction. What is the equation of this ellipse?    Foci on the -axis: . Minor axis , so . For an ellipse, , so . With the major axis vertical,    The vertical ellipse with semi-axes 3 and 5 centered at the origin and foci F1 at (0,4) and F2 at (0,minus 4); a right triangle joins the origin, F1 and the point (3,0), with legs c equals 4 and b equals 3 and hypotenuse a equals 5.         Find a unit vector that is perpendicular to the -plane and points in the negative -direction. If the tail of this vector is placed at , where is its tip?    Perpendicular to the -plane means parallel to the -axis: . Length and pointing in the negative -direction gives : Tip tail vector .       Mark the following statements as True or False. If a statement is true, prove it and if a statement is false, provide a counter-example.     Let and be any two vectors in . Then .     True. Use and the distributive and commutative properties of the dot product: Adding, the terms cancel, leaving . (Geometrically: the sum of the squares of the diagonals of a parallelogram equals the sum of the squares of its four sides.)      Let , , and be non-zero vectors such that . Then .     False. Counter-example: , , . Then , but . (In general only says is perpendicular to , not that it is .)        Consider the points , , and .     Find an equation of the plane that contains , , and .     and . A normal vector is Using the point : , i.e. Check: :  ; :  .      Find parametric equations of the line through that is perpendicular to the plane in part (a).    The line is parallel to the normal :       Find the point where the line in part (b) meets the plane, and use it to find the distance from to the plane.    Substitute into : The line meets the plane at (check:  ). The distance from to the plane is (Same answer from the projection formula: .)     "
},
{
  "id": "spe2-q1",
  "level": "2",
  "url": "worksheet-sample-past-exam-2.html#spe2-q1",
  "type": "Worksheet Exercise",
  "number": "5.11.1",
  "title": "",
  "body": "   Compute the vector whose tail and tip are at and , respectively.     and       Find a vector that points in the opposite direction to (see part (a)) and whose length is triple the length of .    Opposite direction and three times as long: (check: ).      Find the unit vector in the direction of (see part (b)).     Therefore Note that points opposite to .    "
},
{
  "id": "spe2-q2",
  "level": "2",
  "url": "worksheet-sample-past-exam-2.html#spe2-q2",
  "type": "Worksheet Exercise",
  "number": "5.11.2",
  "title": "",
  "body": "  Consider the two vectors and . Write the vector as the sum of two vectors, one of which is parallel to and the other one is perpendicular to it.     Then Check: . Hence    "
},
{
  "id": "spe2-q3",
  "level": "2",
  "url": "worksheet-sample-past-exam-2.html#spe2-q3",
  "type": "Worksheet Exercise",
  "number": "5.11.3",
  "title": "",
  "body": "  Parametrize the following curves.     The quarter-ellipse from to centered at the origin.    The ellipse is , so Check: gives and gives .   The ellipse with semi-axes 2 and 3 centered at the origin, dashed, with the quarter from (0,3) counterclockwise to (minus 2,0) drawn solid with an arrow.        The circle of radius 3 centered at , traced once clockwise starting at .     . A minus sign on the sine term makes the motion clockwise: Check: gives ; gives , so the point moves down first (clockwise).   The circle of radius 3 centered at (minus 1,2), with the starting point (2,2) marked and an arrow showing the clockwise direction of motion.        The line segment from to .     i.e. Check: gives and gives .    "
},
{
  "id": "spe2-q4",
  "level": "2",
  "url": "worksheet-sample-past-exam-2.html#spe2-q4",
  "type": "Worksheet Exercise",
  "number": "5.11.4",
  "title": "",
  "body": "  Consider an ellipse whose center is at the origin. Assume that it has foci  and , and suppose that the length of its minor axis is 6. Assume that the major axis is in the -direction. What is the equation of this ellipse?    Foci on the -axis: . Minor axis , so . For an ellipse, , so . With the major axis vertical,    The vertical ellipse with semi-axes 3 and 5 centered at the origin and foci F1 at (0,4) and F2 at (0,minus 4); a right triangle joins the origin, F1 and the point (3,0), with legs c equals 4 and b equals 3 and hypotenuse a equals 5.     "
},
{
  "id": "spe2-q5",
  "level": "2",
  "url": "worksheet-sample-past-exam-2.html#spe2-q5",
  "type": "Worksheet Exercise",
  "number": "5.11.5",
  "title": "",
  "body": "  Find a unit vector that is perpendicular to the -plane and points in the negative -direction. If the tail of this vector is placed at , where is its tip?    Perpendicular to the -plane means parallel to the -axis: . Length and pointing in the negative -direction gives : Tip tail vector .   "
},
{
  "id": "spe2-q6",
  "level": "2",
  "url": "worksheet-sample-past-exam-2.html#spe2-q6",
  "type": "Worksheet Exercise",
  "number": "5.11.6",
  "title": "",
  "body": "  Mark the following statements as True or False. If a statement is true, prove it and if a statement is false, provide a counter-example.     Let and be any two vectors in . Then .     True. Use and the distributive and commutative properties of the dot product: Adding, the terms cancel, leaving . (Geometrically: the sum of the squares of the diagonals of a parallelogram equals the sum of the squares of its four sides.)      Let , , and be non-zero vectors such that . Then .     False. Counter-example: , , . Then , but . (In general only says is perpendicular to , not that it is .)    "
},
{
  "id": "spe2-q7",
  "level": "2",
  "url": "worksheet-sample-past-exam-2.html#spe2-q7",
  "type": "Worksheet Exercise",
  "number": "5.11.7",
  "title": "",
  "body": "  Consider the points , , and .     Find an equation of the plane that contains , , and .     and . A normal vector is Using the point : , i.e. Check: :  ; :  .      Find parametric equations of the line through that is perpendicular to the plane in part (a).    The line is parallel to the normal :       Find the point where the line in part (b) meets the plane, and use it to find the distance from to the plane.    Substitute into : The line meets the plane at (check:  ). The distance from to the plane is (Same answer from the projection formula: .)    "
},
{
  "id": "worksheet-exam-2",
  "level": "1",
  "url": "worksheet-exam-2.html",
  "type": "Worksheet",
  "number": "5.12",
  "title": "Exam 2",
  "body": " Exam 2   Exam 2 of this quarter (Fall 2026), with solutions. These were the instructions on the exam:    You have 65 minutes . The exam has 7 problems and is worth 20 points .  This is a closed-book exam. No aids of your own are permitted: no formula sheets, notes, phones, tablets, smart watches, or similar. Calculators of any kind are not permitted.  Write your work in a neat and organized format and fully justify every step . An answer without supporting work may receive little or no credit.  Give exact answers. Decimal approximations are not required.  If you need more room, use the blank page at the end of the booklet and say so on the page of the problem.  Any violation of academic integrity, such as the use of AI, calculators, etc., may result in receiving an F and being reported to the Office of Student Life.    The solutions below are fuller than what is expected on the exam. The items marked check are sanity checks, not required steps.  The topics it covers, with links to the notes:                3 points   Let and .     Compute the vector and its length . (1 point)    Tip minus tail:       Find a vector that points in the opposite direction to and whose length is 10. (1 point)    Opposite direction and twice as long as (since ): (check: ).      Find the unit vector in the direction of . (1 point)     , which has length . Therefore It is the unit vector pointing opposite to .       2 points   Consider the surface with equation      Identify this surface and describe it precisely. (1 point)    Complete the squares in and in : Comparing with , the surface is a sphere , with center and radius .      Describe geometrically the set of all points that satisfy both  and . (1 point)    By part (a) the inequality is : the solid ball of radius centered at (the sphere together with its interior). Setting in it gives the solid disk of radius centered at and lying in the plane . (The plane passes through the center of the ball, so the slice is a disk of the full radius . Because of the inequality, the set is the disk and not just its boundary circle.)       2 points   Consider the two vectors and . Write the vector as the sum of two vectors, one of which is parallel to and the other one is perpendicular to it.     The parallel part is the projection of onto : and the perpendicular part is what is left over: Check: , so really is perpendicular to . Hence       3 points   In parts (a) and (b), parametrize the given curve: give the parametric equations and the range of the parameter.     The lower half of the ellipse , traced from to . (1 point)    The ellipse is , so , . To start at and move below the -axis we need as increases from , so we take the minus sign: Check: gives ; gives , below the axis; gives .   The ellipse with semi-axes 4 and 3 centered at the origin, its upper half dashed and its lower half drawn solid from (4,0) through (0,minus 3) to (minus 4,0), with an arrow at (minus 4,0).        The circle of radius 2 centered at , traced once counterclockwise , starting at the point . (1 point)    The circle is . The starting point is the top of the circle, and moving counterclockwise from the top means moving to the left first. One parametrization that does this is Check: ; gives ; gives , the leftmost point, so the motion is counterclockwise. (Equivalently, , for .)   The circle of radius 2 centered at (minus 3,1), to the left of the y axis, with the starting point (minus 3,3) at its top marked and an arrow from there pointing to the left, showing the counterclockwise direction of motion.        Consider the curve with parametric equations Sketch the curve. (1 point)    From we get , and also , since a square root is never negative. Substituting into , As runs from to , runs from to , so the curve is only the part of the parabola with : it starts at when , passes through when , and ends at when , moving to the right and downward as increases. (The left half of the parabola is not traced at all, because is never negative, and the part with is not traced because .)   The parabola y equals 1 minus x squared, dashed, with the arc from (0,1) through (1,0) to (2,minus 3) drawn solid and an arrow at (2,minus 3); the rest of the parabola is not traced.         3 points    Find the equation of the hyperbola whose vertices are and and whose foci are and . Find the equations of its asymptotes, and sketch the hyperbola together with its asymptotes. (2 points)    The vertices and foci lie on the -axis, so the hyperbola opens up and down and has the form with vertices and foci , where . The vertices give and the foci give , so and . Hence The asymptotes are the lines , exactly as for a hyperbola that opens left and right, that is,    The hyperbola y squared over 9 minus x squared over 16 equals 1: an upper branch with vertex (0,3) and a lower branch with vertex (0,minus 3), the foci F1 at (0,5) and F2 at (0,minus 5) marked on the y axis, and the two dashed asymptotes y equals plus or minus three quarters x crossing at the origin.        Find the equation of the parabola whose focus is and whose directrix is the line . In which direction does the parabola open? (1 point)    A point lies on the parabola exactly when its distance to the focus equals its distance to the directrix: Squaring both sides and expanding, so The directrix is vertical and the focus lies to its left , so the parabola opens to the left . (Its vertex is the origin, halfway between the focus and the directrix, and with .)   The parabola y squared equals minus 12 x, with vertex at the origin and opening to the left, its focus F at (minus 3,0) marked inside it, and the dashed vertical directrix x equals 3 to the right of the y axis.         4 points   Consider the points , , , and .     Find an equation of the plane that contains , , and , and find the area of the triangle . (2 points)     and . A normal vector to the plane is Any non-zero multiple of is also a normal vector, so we may use the simpler . Using the point : Check: :  ; :  .  The area of the triangle is half the area of the parallelogram spanned by and :       Find parametric equations of the line through that is perpendicular to the plane of part (a). (1 point)    The line is parallel to the normal vector of the plane and passes through :       Find the point where the line of part (b) meets the plane, and use it to find the distance from to the plane. (1 point)    Substitute the line into : The line meets the plane at (check:  ). Since the line is perpendicular to the plane, is the point of the plane closest to , and the distance from to the plane is (Same answer from the distance formula: with and gives .)       3 points   Decide whether each statement below is true or false. Clearly justify your answer: a correct answer with an incorrect or unclear justification will not earn credit.      True or False? Let , and be vectors in with . If and , then . (2 points)     True. Let . By the distributive properties of the two products, Since , the first equation says that is parallel to or is ; either way for some scalar . Substituting into the second equation, and forces . Hence , that is, .  (Neither condition alone is enough. Adding to a vector perpendicular to does not change , and adding a vector parallel to does not change ; a vector that is both perpendicular and parallel to can only be , which is what the proof shows.)       True or False? Suppose and are vectors with , and . Then . (1 point)     False. Let be the angle between the two vectors, . From , so  or  . The given information does not determine the sign of , and therefore only can be concluded: the absolute value is determined, the sign is not.  Counterexample: take and , the vector of length that makes the angle with . Then , , but .       Answers at a glance    (a) , ; (b) ; (c) .  (a) the sphere : center , radius ; (b) the solid disk in the plane , centered at with radius .  (parallel part first).  (a) , , ; (b) , , ; (c) with : the arc of the parabola from to , traced to the right.  (a) , asymptotes ; (b) , opening to the left.  (a) , area ; (b) , , ; (c) , distance .  (a) True; (b) False: and the sign is not determined (for example , gives ).     "
},
{
  "id": "ex2-p1",
  "level": "2",
  "url": "worksheet-exam-2.html#ex2-p1",
  "type": "Worksheet Exercise",
  "number": "5.12.1",
  "title": "3 points.",
  "body": " 3 points   Let and .     Compute the vector and its length . (1 point)    Tip minus tail:       Find a vector that points in the opposite direction to and whose length is 10. (1 point)    Opposite direction and twice as long as (since ): (check: ).      Find the unit vector in the direction of . (1 point)     , which has length . Therefore It is the unit vector pointing opposite to .    "
},
{
  "id": "ex2-p2",
  "level": "2",
  "url": "worksheet-exam-2.html#ex2-p2",
  "type": "Worksheet Exercise",
  "number": "5.12.2",
  "title": "2 points.",
  "body": " 2 points   Consider the surface with equation      Identify this surface and describe it precisely. (1 point)    Complete the squares in and in : Comparing with , the surface is a sphere , with center and radius .      Describe geometrically the set of all points that satisfy both  and . (1 point)    By part (a) the inequality is : the solid ball of radius centered at (the sphere together with its interior). Setting in it gives the solid disk of radius centered at and lying in the plane . (The plane passes through the center of the ball, so the slice is a disk of the full radius . Because of the inequality, the set is the disk and not just its boundary circle.)    "
},
{
  "id": "ex2-p3",
  "level": "2",
  "url": "worksheet-exam-2.html#ex2-p3",
  "type": "Worksheet Exercise",
  "number": "5.12.3",
  "title": "2 points.",
  "body": " 2 points   Consider the two vectors and . Write the vector as the sum of two vectors, one of which is parallel to and the other one is perpendicular to it.     The parallel part is the projection of onto : and the perpendicular part is what is left over: Check: , so really is perpendicular to . Hence    "
},
{
  "id": "ex2-p4",
  "level": "2",
  "url": "worksheet-exam-2.html#ex2-p4",
  "type": "Worksheet Exercise",
  "number": "5.12.4",
  "title": "3 points.",
  "body": " 3 points   In parts (a) and (b), parametrize the given curve: give the parametric equations and the range of the parameter.     The lower half of the ellipse , traced from to . (1 point)    The ellipse is , so , . To start at and move below the -axis we need as increases from , so we take the minus sign: Check: gives ; gives , below the axis; gives .   The ellipse with semi-axes 4 and 3 centered at the origin, its upper half dashed and its lower half drawn solid from (4,0) through (0,minus 3) to (minus 4,0), with an arrow at (minus 4,0).        The circle of radius 2 centered at , traced once counterclockwise , starting at the point . (1 point)    The circle is . The starting point is the top of the circle, and moving counterclockwise from the top means moving to the left first. One parametrization that does this is Check: ; gives ; gives , the leftmost point, so the motion is counterclockwise. (Equivalently, , for .)   The circle of radius 2 centered at (minus 3,1), to the left of the y axis, with the starting point (minus 3,3) at its top marked and an arrow from there pointing to the left, showing the counterclockwise direction of motion.        Consider the curve with parametric equations Sketch the curve. (1 point)    From we get , and also , since a square root is never negative. Substituting into , As runs from to , runs from to , so the curve is only the part of the parabola with : it starts at when , passes through when , and ends at when , moving to the right and downward as increases. (The left half of the parabola is not traced at all, because is never negative, and the part with is not traced because .)   The parabola y equals 1 minus x squared, dashed, with the arc from (0,1) through (1,0) to (2,minus 3) drawn solid and an arrow at (2,minus 3); the rest of the parabola is not traced.      "
},
{
  "id": "ex2-p5",
  "level": "2",
  "url": "worksheet-exam-2.html#ex2-p5",
  "type": "Worksheet Exercise",
  "number": "5.12.5",
  "title": "3 points.",
  "body": " 3 points    Find the equation of the hyperbola whose vertices are and and whose foci are and . Find the equations of its asymptotes, and sketch the hyperbola together with its asymptotes. (2 points)    The vertices and foci lie on the -axis, so the hyperbola opens up and down and has the form with vertices and foci , where . The vertices give and the foci give , so and . Hence The asymptotes are the lines , exactly as for a hyperbola that opens left and right, that is,    The hyperbola y squared over 9 minus x squared over 16 equals 1: an upper branch with vertex (0,3) and a lower branch with vertex (0,minus 3), the foci F1 at (0,5) and F2 at (0,minus 5) marked on the y axis, and the two dashed asymptotes y equals plus or minus three quarters x crossing at the origin.        Find the equation of the parabola whose focus is and whose directrix is the line . In which direction does the parabola open? (1 point)    A point lies on the parabola exactly when its distance to the focus equals its distance to the directrix: Squaring both sides and expanding, so The directrix is vertical and the focus lies to its left , so the parabola opens to the left . (Its vertex is the origin, halfway between the focus and the directrix, and with .)   The parabola y squared equals minus 12 x, with vertex at the origin and opening to the left, its focus F at (minus 3,0) marked inside it, and the dashed vertical directrix x equals 3 to the right of the y axis.      "
},
{
  "id": "ex2-p6",
  "level": "2",
  "url": "worksheet-exam-2.html#ex2-p6",
  "type": "Worksheet Exercise",
  "number": "5.12.6",
  "title": "4 points.",
  "body": " 4 points   Consider the points , , , and .     Find an equation of the plane that contains , , and , and find the area of the triangle . (2 points)     and . A normal vector to the plane is Any non-zero multiple of is also a normal vector, so we may use the simpler . Using the point : Check: :  ; :  .  The area of the triangle is half the area of the parallelogram spanned by and :       Find parametric equations of the line through that is perpendicular to the plane of part (a). (1 point)    The line is parallel to the normal vector of the plane and passes through :       Find the point where the line of part (b) meets the plane, and use it to find the distance from to the plane. (1 point)    Substitute the line into : The line meets the plane at (check:  ). Since the line is perpendicular to the plane, is the point of the plane closest to , and the distance from to the plane is (Same answer from the distance formula: with and gives .)    "
},
{
  "id": "ex2-p7",
  "level": "2",
  "url": "worksheet-exam-2.html#ex2-p7",
  "type": "Worksheet Exercise",
  "number": "5.12.7",
  "title": "3 points.",
  "body": " 3 points   Decide whether each statement below is true or false. Clearly justify your answer: a correct answer with an incorrect or unclear justification will not earn credit.      True or False? Let , and be vectors in with . If and , then . (2 points)     True. Let . By the distributive properties of the two products, Since , the first equation says that is parallel to or is ; either way for some scalar . Substituting into the second equation, and forces . Hence , that is, .  (Neither condition alone is enough. Adding to a vector perpendicular to does not change , and adding a vector parallel to does not change ; a vector that is both perpendicular and parallel to can only be , which is what the proof shows.)       True or False? Suppose and are vectors with , and . Then . (1 point)     False. Let be the angle between the two vectors, . From , so  or  . The given information does not determine the sign of , and therefore only can be concluded: the absolute value is determined, the sign is not.  Counterexample: take and , the vector of length that makes the angle with . Then , , but .    "
},
{
  "id": "worksheet-assignment-7",
  "level": "1",
  "url": "worksheet-assignment-7.html",
  "type": "Worksheet",
  "number": "5.13",
  "title": "Assignment 7",
  "body": " Assignment 7   These problems match quadric surfaces to their equations and identify and sketch a quadric surface by slicing it with the coordinate planes, sketch domains of functions of two variables, reason about level curves, identify and sketch level surfaces, and ask when a limit of a function of two variables exists and how to show that one does not. If you would like to review the material first, see , and .    Matching Quadric Surfaces    Six quadric surfaces labeled A through F: an ellipsoid, a cone opening along the y axis, a saddle, a cylinder parallel to the y axis, a paraboloid opening along the positive y axis, and two bowl-shaped pieces meeting at the origin.       Match the equations of the surfaces with the graphs A F shown above by entering a letter from A to F in each blank.  matches graph .  matches graph .  matches graph .  matches graph .                       We identify each surface by slicing, just as in this section. Here the special axis is the -axis, so we slice with the planes  and  For the plane gives no trace for a single point when and ellipses that grow as increases. The planes and give the parabolas and both opening in the positive direction. Ellipses on one side only together with parabolas: an elliptical paraboloid opening along the positive -axis, graph E.  For the plane gives an ellipse for every on both sides of the origin, shrinking to a single point when The plane gives the two crossing lines Ellipses collapsing to a point, together with crossing lines: an elliptic cone along the -axis, graph B.  For the variable is missing, so the plane gives the same ellipse for every value of Identical elliptical slices at every station: a cylinder parallel to the -axis, graph D.  For the plane gives the parabola opening in the positive direction, while the plane gives the parabola opening in the negative direction, and the plane gives the crossing lines Parabolas opening in opposite directions: a hyperbolic paraboloid, a saddle, graph C.  Graphs A and F match none of the equations. Slicing the ellipsoid in A gives bounded ellipses in every direction, which none of the equations produce. Slicing the two bowls in F with planes gives ellipses whose size grows like unlike the straight-sided linear growth of the cone in B.          Identify and sketch the surface corresponding to the following equation:     We can rewrite the equation as . Let us look at its traces:    : the horizontal traces are circles of radius (for ).     : , a pair of lines intersecting at the origin.     : , a pair of lines intersecting at the origin.   The surface is a double cone with its vertex at the origin, opening along the -axis. See .   The surface : a double cone with vertex at the origin. Horizontal cross sections are circles of radius .    A double cone drawn in a three dimensional coordinate system: an upper cone opening upward along the z axis and a mirror image cone opening downward, meeting at a single vertex at the origin. Each cone is capped by an ellipse representing a circular cross section.          Identify and sketch the surface .    We can rewrite the equation as . Let us look at its traces:    : , circles with radius .     : , hyperbolas.     : , hyperbolas (for : ).   The surface is a hyperboloid of one sheet whose axis is the -axis. See .   The hyperboloid of one sheet , opening along the -axis. The narrowest circle, of radius 2, occurs at .    A hyperboloid of one sheet drawn with its axis along the horizontal y axis: a surface shaped like a cooling tower lying on its side, with a narrow circular waist at the center and wide circular openings at the left and right ends, outlined by two large end ellipses and hyperbola shaped side curves.          Identify and sketch the surface corresponding to the equation . Give reasons for your choice.    We can rewrite the equation as . Let us look at its traces:    : forces , the single point .     : , a parabola in the -plane.     : , a parabola in the -plane.     : , ellipses.   The surface is an elliptic paraboloid with vertex at the origin, opening along the positive -axis. See .   The elliptic paraboloid : a bowl with its vertex at the origin, opening along the positive -axis. Cross sections are ellipses.    A bowl shaped surface in a three dimensional coordinate system with its vertex at the origin, opening to the right along the positive y axis. The bowl is outlined by two parabola shaped profile curves and capped by an ellipse at its wide right end.          Sketch the surface in three dimensions. Label any points where the surface crosses the coordinate axes.    Collect everything on the left and divide by : Two minus signs and one plus sign, with the constant on the right, identify this as a hyperboloid of two sheets . The axis is the one belonging to the positive term, so the axis is the -axis.  The traces confirm this.   Setting gives , which is an ellipse when , a single point when , and empty when . So there is nothing at all in the slab : this is why there are two separate sheets.    Setting gives , a hyperbola opening along the -axis, and setting gives , likewise.      Axis crossings. Setting gives , impossible; setting gives , impossible. Setting gives , so the surface meets the axes only at the two vertices See .   The hyperboloid of two sheets , with vertices at . Nothing at all lies in the slab , which is why the two sheets are separate.    Two bowl shaped sheets opening away from each other along the y axis, with vertices at y equals two and y equals negative two. The region between the two vertices is empty.          Sketch the domain of .    The square root is defined exactly when its argument is non-negative, so the domain is the closed half-plane on and above the line . See .   The domain of is the shaded closed half-plane , including the boundary line itself.          y=3x    y\\ge 3x                  In are level curves of and for some function . What's wrong?   Two curves labelled and that cross each other.     d1(t) = (t, 0.55*t + 0.15*sin(2*t))  d2(t) = (t, 2.2 - 0.55*t - 0.15*sin(2*t))       P    g=2    g=3    g=2    g=3               Two level curves belonging to different values can never intersect. At the point where the drawn curves cross, the first curve says while the second says . Since is a function, it assigns exactly one output to the point , so — which is impossible. Hence no function can have the level curves shown.      Let be a function of 3 variables defined by Find the equation for the level surface of through the point and sketch this level surface. Label any points where the surface crosses a coordinate axis AND label the value of on the surface.    Evaluating at the given point, so the level surface is , i.e. This is an ellipsoid with semi-axes , , and . It crosses the axes at , , and . See .   The level surface , i.e. the ellipsoid , with its axis intercepts.    An ellipsoid centered at the origin, elongated along the y axis. It meets the x axis at plus and minus three, the y axis at plus and minus six, and the z axis at plus and minus two. Three dashed ellipses show its cross sections in the coordinate planes.          Sketch the level surface for .    The level surface is , i.e. Rewriting as shows that , so or : no part of the surface lies between the two horizontal planes . The traces are    with : , circles;     : , hyperbolas;     : , hyperbolas.   Hence the level surface is a hyperboloid of two sheets , symmetric about the -axis, with vertices . See .   The level surface : a hyperboloid of two sheets about the -axis with vertices .    Two bowl shaped sheets in a three dimensional coordinate system, one opening upward with its lowest point at zero comma zero comma two, and its mirror image opening downward with highest point at zero comma zero comma negative two. Each sheet is capped by an ellipse.         True or False   If exists, the function must be defined or continuous at .  Justify your answer fully: give a proof if the statement is true, or a counterexample if it is false.    False.    We can for example define to be zero when and to be when . If we then pick , the limit of for exists but it is not equal to . We could also leave undefined at the origin to give another counterexample.     True or False   If as along any line through , then .  Justify your answer fully: give a proof if the statement is true, or a counterexample if it is false.    False.    A first counterexample is the function of , Write and . Along the vertical line we have , so . Every other line through is , and along it So along every line through , and the hypothesis holds with . But along the curve , traced as , , we have , and so along this curve. The two values differ, so does not exist; in particular it is not .  A second counterexample is Along every straight line passing through the origin this will be constant near the origin, but the limit approaching via the parabola is . See .   The counterexample. The function is on the shaded region and everywhere else. Every line through the origin leaves the shaded region near the origin, but the parabola stays inside it.     ptop(t) = (t, 2*t^2)  pmid(t) = (t, t^2)  ftop(t) = 2*t^2  fzero(t) = 0          y=2x^2    y=x^2    y=mx    f=1                   Discuss continuity of the following functions. At any point where a function is not continuous, say which of the three conditions in are satisfied there and which are not.                   This is obviously continuous whenever the denominator is nonzero, i.e. everywhere except at the origin. But at the origin it is not continuous (or rather we can't extend the function to the origin in a way which makes it continuous): if we approach the origin via any of the coordinate axes we get a limit of , but if we approach it via the path we get a limit Hence the limit does not exist.  In terms of the definition: at every point other than the origin all three conditions hold. At the origin, condition 1 fails, since is not defined there (the denominator is ), and condition 2 fails as well, since the limit does not exist; so condition 3 cannot hold either.    This is continuous when the denominator is nonzero, so everywhere except at . At it can't be defined in a way which makes the function continuous: approaching via the -axis, we get the limit On the other hand, if we approach on the line we get the limit Hence the limit does not exist.  In terms of the definition: at every point other than all three conditions hold. At , condition 1 fails, since is not defined there, and condition 2 fails as well, since the limit does not exist; so condition 3 cannot hold either.     It is not necessary to discuss whether or can be made continuous by assigning a value at the point in question: the problem does not ask for it.      Evaluate each of the following limits or show that it does not exist.                   Along the path : Along the path : Since , the limit does not exist.    We factor the numerator as a difference of squares, , and cancel the common factor :          Find the limit, if it exists, or show that it does not exist:     Along the path , (so that ): Along the path , (so that ): Since the limits computed along the two paths are not equal, the limit does not exist.      Find the following limit, if it exists, or show that it does not exist:     Along the path : Along the path : Since , the limit does not exist.    "
},
{
  "id": "exercise-quadric-graph-match",
  "level": "2",
  "url": "worksheet-assignment-7.html#exercise-quadric-graph-match",
  "type": "Worksheet Exercise",
  "number": "5.13.1",
  "title": "Matching Quadric Surfaces.",
  "body": " Matching Quadric Surfaces    Six quadric surfaces labeled A through F: an ellipsoid, a cone opening along the y axis, a saddle, a cylinder parallel to the y axis, a paraboloid opening along the positive y axis, and two bowl-shaped pieces meeting at the origin.       Match the equations of the surfaces with the graphs A F shown above by entering a letter from A to F in each blank.  matches graph .  matches graph .  matches graph .  matches graph .                       We identify each surface by slicing, just as in this section. Here the special axis is the -axis, so we slice with the planes  and  For the plane gives no trace for a single point when and ellipses that grow as increases. The planes and give the parabolas and both opening in the positive direction. Ellipses on one side only together with parabolas: an elliptical paraboloid opening along the positive -axis, graph E.  For the plane gives an ellipse for every on both sides of the origin, shrinking to a single point when The plane gives the two crossing lines Ellipses collapsing to a point, together with crossing lines: an elliptic cone along the -axis, graph B.  For the variable is missing, so the plane gives the same ellipse for every value of Identical elliptical slices at every station: a cylinder parallel to the -axis, graph D.  For the plane gives the parabola opening in the positive direction, while the plane gives the parabola opening in the negative direction, and the plane gives the crossing lines Parabolas opening in opposite directions: a hyperbolic paraboloid, a saddle, graph C.  Graphs A and F match none of the equations. Slicing the ellipsoid in A gives bounded ellipses in every direction, which none of the equations produce. Slicing the two bowls in F with planes gives ellipses whose size grows like unlike the straight-sided linear growth of the cone in B.       "
},
{
  "id": "rf-5",
  "level": "2",
  "url": "worksheet-assignment-7.html#rf-5",
  "type": "Worksheet Exercise",
  "number": "5.13.2",
  "title": "",
  "body": "  Identify and sketch the surface corresponding to the following equation:     We can rewrite the equation as . Let us look at its traces:    : the horizontal traces are circles of radius (for ).     : , a pair of lines intersecting at the origin.     : , a pair of lines intersecting at the origin.   The surface is a double cone with its vertex at the origin, opening along the -axis. See .   The surface : a double cone with vertex at the origin. Horizontal cross sections are circles of radius .    A double cone drawn in a three dimensional coordinate system: an upper cone opening upward along the z axis and a mirror image cone opening downward, meeting at a single vertex at the origin. Each cone is capped by an ellipse representing a circular cross section.       "
},
{
  "id": "rw23-7",
  "level": "2",
  "url": "worksheet-assignment-7.html#rw23-7",
  "type": "Worksheet Exercise",
  "number": "5.13.3",
  "title": "",
  "body": "  Identify and sketch the surface .    We can rewrite the equation as . Let us look at its traces:    : , circles with radius .     : , hyperbolas.     : , hyperbolas (for : ).   The surface is a hyperboloid of one sheet whose axis is the -axis. See .   The hyperboloid of one sheet , opening along the -axis. The narrowest circle, of radius 2, occurs at .    A hyperboloid of one sheet drawn with its axis along the horizontal y axis: a surface shaped like a cooling tower lying on its side, with a narrow circular waist at the center and wide circular openings at the left and right ends, outlined by two large end ellipses and hyperbola shaped side curves.       "
},
{
  "id": "rw21-10",
  "level": "2",
  "url": "worksheet-assignment-7.html#rw21-10",
  "type": "Worksheet Exercise",
  "number": "5.13.4",
  "title": "",
  "body": "  Identify and sketch the surface corresponding to the equation . Give reasons for your choice.    We can rewrite the equation as . Let us look at its traces:    : forces , the single point .     : , a parabola in the -plane.     : , a parabola in the -plane.     : , ellipses.   The surface is an elliptic paraboloid with vertex at the origin, opening along the positive -axis. See .   The elliptic paraboloid : a bowl with its vertex at the origin, opening along the positive -axis. Cross sections are ellipses.    A bowl shaped surface in a three dimensional coordinate system with its vertex at the origin, opening to the right along the positive y axis. The bowl is outlined by two parabola shaped profile curves and capped by an ellipse at its wide right end.       "
},
{
  "id": "m2b-2",
  "level": "2",
  "url": "worksheet-assignment-7.html#m2b-2",
  "type": "Worksheet Exercise",
  "number": "5.13.5",
  "title": "",
  "body": "  Sketch the surface in three dimensions. Label any points where the surface crosses the coordinate axes.    Collect everything on the left and divide by : Two minus signs and one plus sign, with the constant on the right, identify this as a hyperboloid of two sheets . The axis is the one belonging to the positive term, so the axis is the -axis.  The traces confirm this.   Setting gives , which is an ellipse when , a single point when , and empty when . So there is nothing at all in the slab : this is why there are two separate sheets.    Setting gives , a hyperbola opening along the -axis, and setting gives , likewise.      Axis crossings. Setting gives , impossible; setting gives , impossible. Setting gives , so the surface meets the axes only at the two vertices See .   The hyperboloid of two sheets , with vertices at . Nothing at all lies in the slab , which is why the two sheets are separate.    Two bowl shaped sheets opening away from each other along the y axis, with vertices at y equals two and y equals negative two. The region between the two vertices is empty.       "
},
{
  "id": "pp-26",
  "level": "2",
  "url": "worksheet-assignment-7.html#pp-26",
  "type": "Worksheet Exercise",
  "number": "5.13.6",
  "title": "",
  "body": "  Sketch the domain of .    The square root is defined exactly when its argument is non-negative, so the domain is the closed half-plane on and above the line . See .   The domain of is the shaded closed half-plane , including the boundary line itself.          y=3x    y\\ge 3x               "
},
{
  "id": "pp-27",
  "level": "2",
  "url": "worksheet-assignment-7.html#pp-27",
  "type": "Worksheet Exercise",
  "number": "5.13.7",
  "title": "",
  "body": "  In are level curves of and for some function . What's wrong?   Two curves labelled and that cross each other.     d1(t) = (t, 0.55*t + 0.15*sin(2*t))  d2(t) = (t, 2.2 - 0.55*t - 0.15*sin(2*t))       P    g=2    g=3    g=2    g=3               Two level curves belonging to different values can never intersect. At the point where the drawn curves cross, the first curve says while the second says . Since is a function, it assigns exactly one output to the point , so — which is impossible. Hence no function can have the level curves shown.   "
},
{
  "id": "rw17-6",
  "level": "2",
  "url": "worksheet-assignment-7.html#rw17-6",
  "type": "Worksheet Exercise",
  "number": "5.13.8",
  "title": "",
  "body": "  Let be a function of 3 variables defined by Find the equation for the level surface of through the point and sketch this level surface. Label any points where the surface crosses a coordinate axis AND label the value of on the surface.    Evaluating at the given point, so the level surface is , i.e. This is an ellipsoid with semi-axes , , and . It crosses the axes at , , and . See .   The level surface , i.e. the ellipsoid , with its axis intercepts.    An ellipsoid centered at the origin, elongated along the y axis. It meets the x axis at plus and minus three, the y axis at plus and minus six, and the z axis at plus and minus two. Three dashed ellipses show its cross sections in the coordinate planes.       "
},
{
  "id": "pp-25",
  "level": "2",
  "url": "worksheet-assignment-7.html#pp-25",
  "type": "Worksheet Exercise",
  "number": "5.13.9",
  "title": "",
  "body": "  Sketch the level surface for .    The level surface is , i.e. Rewriting as shows that , so or : no part of the surface lies between the two horizontal planes . The traces are    with : , circles;     : , hyperbolas;     : , hyperbolas.   Hence the level surface is a hyperboloid of two sheets , symmetric about the -axis, with vertices . See .   The level surface : a hyperboloid of two sheets about the -axis with vertices .    Two bowl shaped sheets in a three dimensional coordinate system, one opening upward with its lowest point at zero comma zero comma two, and its mirror image opening downward with highest point at zero comma zero comma negative two. Each sheet is capped by an ellipse.       "
},
{
  "id": "rm2-lim-1-a",
  "level": "2",
  "url": "worksheet-assignment-7.html#rm2-lim-1-a",
  "type": "Worksheet Exercise",
  "number": "5.13.10",
  "title": "True or False.",
  "body": " True or False   If exists, the function must be defined or continuous at .  Justify your answer fully: give a proof if the statement is true, or a counterexample if it is false.    False.    We can for example define to be zero when and to be when . If we then pick , the limit of for exists but it is not equal to . We could also leave undefined at the origin to give another counterexample.   "
},
{
  "id": "rm2-lim-1-c",
  "level": "2",
  "url": "worksheet-assignment-7.html#rm2-lim-1-c",
  "type": "Worksheet Exercise",
  "number": "5.13.11",
  "title": "True or False.",
  "body": " True or False   If as along any line through , then .  Justify your answer fully: give a proof if the statement is true, or a counterexample if it is false.    False.    A first counterexample is the function of , Write and . Along the vertical line we have , so . Every other line through is , and along it So along every line through , and the hypothesis holds with . But along the curve , traced as , , we have , and so along this curve. The two values differ, so does not exist; in particular it is not .  A second counterexample is Along every straight line passing through the origin this will be constant near the origin, but the limit approaching via the parabola is . See .   The counterexample. The function is on the shaded region and everywhere else. Every line through the origin leaves the shaded region near the origin, but the parabola stays inside it.     ptop(t) = (t, 2*t^2)  pmid(t) = (t, t^2)  ftop(t) = 2*t^2  fzero(t) = 0          y=2x^2    y=x^2    y=mx    f=1                "
},
{
  "id": "rm2-lim-3",
  "level": "2",
  "url": "worksheet-assignment-7.html#rm2-lim-3",
  "type": "Worksheet Exercise",
  "number": "5.13.12",
  "title": "",
  "body": "  Discuss continuity of the following functions. At any point where a function is not continuous, say which of the three conditions in are satisfied there and which are not.                   This is obviously continuous whenever the denominator is nonzero, i.e. everywhere except at the origin. But at the origin it is not continuous (or rather we can't extend the function to the origin in a way which makes it continuous): if we approach the origin via any of the coordinate axes we get a limit of , but if we approach it via the path we get a limit Hence the limit does not exist.  In terms of the definition: at every point other than the origin all three conditions hold. At the origin, condition 1 fails, since is not defined there (the denominator is ), and condition 2 fails as well, since the limit does not exist; so condition 3 cannot hold either.    This is continuous when the denominator is nonzero, so everywhere except at . At it can't be defined in a way which makes the function continuous: approaching via the -axis, we get the limit On the other hand, if we approach on the line we get the limit Hence the limit does not exist.  In terms of the definition: at every point other than all three conditions hold. At , condition 1 fails, since is not defined there, and condition 2 fails as well, since the limit does not exist; so condition 3 cannot hold either.     It is not necessary to discuss whether or can be made continuous by assigning a value at the point in question: the problem does not ask for it.   "
},
{
  "id": "rw23-2",
  "level": "2",
  "url": "worksheet-assignment-7.html#rw23-2",
  "type": "Worksheet Exercise",
  "number": "5.13.13",
  "title": "",
  "body": "  Evaluate each of the following limits or show that it does not exist.                   Along the path : Along the path : Since , the limit does not exist.    We factor the numerator as a difference of squares, , and cancel the common factor :       "
},
{
  "id": "rw21-6",
  "level": "2",
  "url": "worksheet-assignment-7.html#rw21-6",
  "type": "Worksheet Exercise",
  "number": "5.13.14",
  "title": "",
  "body": "  Find the limit, if it exists, or show that it does not exist:     Along the path , (so that ): Along the path , (so that ): Since the limits computed along the two paths are not equal, the limit does not exist.   "
},
{
  "id": "rw22-6",
  "level": "2",
  "url": "worksheet-assignment-7.html#rw22-6",
  "type": "Worksheet Exercise",
  "number": "5.13.15",
  "title": "",
  "body": "  Find the following limit, if it exists, or show that it does not exist:     Along the path : Along the path : Since , the limit does not exist.   "
},
{
  "id": "worksheet-assignment-8",
  "level": "1",
  "url": "worksheet-assignment-8.html",
  "type": "Worksheet",
  "number": "5.14",
  "title": "Assignment 8",
  "body": " Assignment 8   These problems compute and estimate higher order partial derivatives, and then apply the chain rule to functions of several variables: differentiating a composition both by the chain rule and by substitution, deciding a True\/False statement about a rate along a curve, proving Euler's relation for homogeneous functions, and working through a dependency tree with two intermediate levels. If you would like to review the material first, see and .     Higher order computation   Prove that is a solution of the diffusion equation     We compute the needed derivatives:   We see that the right hand side of the third equation is times the right hand side of the first, i.e. multiplying by gives exactly , showing that satisfies the diffusion equation.      Let . Compute and .    Note first that , which makes the differentiation easier. Treating the other variables as constants, For the mixed partial, differentiate first with respect to and then with respect to :       A metal plate occupies the square , , and is heated so that the temperature at the point is , measured in degrees Fahrenheit. Distances are measured in feet. The table below records some measured values of .   Measured temperatures in                    Approximate and interpret your answer, with units, in the context of the problem.    Approximate , and give its units.    An ant walks across the plate along the path Approximate the rate at which the temperature the ant feels is changing at the moment it is at the point , and give the units.        (a) A partial derivative is a limit of difference quotients, so with the data we have we approximate it by a difference quotient. Holding fixed and stepping forward in from to , The units are degrees Fahrenheit per foot. The interpretation: at the point , if the ant moves in the positive -direction while its -coordinate stays fixed, the temperature increases at a rate of about per foot.   (b) By definition , so we compute at two different values of and then take a difference quotient in . We already have , and in the same way Therefore The units are degrees Fahrenheit per foot per foot, i.e. . This says that as we move in the -direction, the rate at which the temperature rises in the -direction is itself decreasing.   (c) First we find the value of at which the ant is at . We need and indeed at , as required. Note that lies in the given interval .  Next we differentiate the path:   We also need , which we approximate from the table just as before, stepping forward in :   Now the chain rule gives The units are degrees Fahrenheit per unit of (per minute, if is measured in minutes). So the ant is cooling off at about per unit of time. This makes sense: the ant is moving slightly in the direction, which cools it a little, and it is moving in the direction, which cools it a lot. shows the situation.   The nine data points of and the ant's path. At the ant is at and its velocity is . Temperatures fall as we move up and to the left, so the ant is cooling.    A grid of nine labelled temperature readings on the x y plane, together with the ant's curved path passing through the point one comma one, and the velocity vector of the ant drawn at that point pointing up and slightly to the left.     ant(t) = (1 - log(2*t-3)\/8, 2^t\/4)                70   65  58  74  68  59  79  75  65   \\left\\langle x'(2), y'(2)\\right\\rangle    \\text{ant's path}                    Compute the partial derivatives of with respect to for using both the chain rule and by plugging in and .    Using the chain rule:   Plugging in, we see and easily obtain the same partial derivatives.     True or False   Consider . Then at .  Justify your answer fully: give a proof if the statement is true, or a counterexample if it is false.    True.    Writing and , we see that Now we see from the chain rule that      Homogeneous functions   A function is called homogeneous of degree if it satisfies the equation for all , where is a positive integer and has continuous second order derivatives.   Verify that is homogeneous of degree 3.    Show that if is homogeneous of degree then (Hint: use the Chain Rule to differentiate with respect to .)    If is homogeneous of degree , show that for .               Using the chain rule we obtain On the other hand, the homogeneity condition shows that Now we can equate the right hand sides of equations and and set to obtain the desired equation.    We take the partial -derivative of both sides of the equation (this is just plugging in and instead of and ): Hence after canceling one , and plugging in , shows the desired equation.         Let Compute and .    The dependency tree is shown in . We first compute and at we have    The tree diagram for with , , and .    A tree diagram with w at the top. Three branches lead down from w to x, y, and z. From x, two branches lead to s and t; from y, two branches lead to s and t; from z, a single branch leads to t.      By the chain rule, since , Similarly,     "
},
{
  "id": "rm2-pd-1",
  "level": "2",
  "url": "worksheet-assignment-8.html#rm2-pd-1",
  "type": "Worksheet Exercise",
  "number": "5.14.1",
  "title": "Higher order computation.",
  "body": " Higher order computation   Prove that is a solution of the diffusion equation     We compute the needed derivatives:   We see that the right hand side of the third equation is times the right hand side of the first, i.e. multiplying by gives exactly , showing that satisfies the diffusion equation.   "
},
{
  "id": "pp-28",
  "level": "2",
  "url": "worksheet-assignment-8.html#pp-28",
  "type": "Worksheet Exercise",
  "number": "5.14.2",
  "title": "",
  "body": "  Let . Compute and .    Note first that , which makes the differentiation easier. Treating the other variables as constants, For the mixed partial, differentiate first with respect to and then with respect to :    "
},
{
  "id": "q1-3",
  "level": "2",
  "url": "worksheet-assignment-8.html#q1-3",
  "type": "Worksheet Exercise",
  "number": "5.14.3",
  "title": "",
  "body": "  A metal plate occupies the square , , and is heated so that the temperature at the point is , measured in degrees Fahrenheit. Distances are measured in feet. The table below records some measured values of .   Measured temperatures in                    Approximate and interpret your answer, with units, in the context of the problem.    Approximate , and give its units.    An ant walks across the plate along the path Approximate the rate at which the temperature the ant feels is changing at the moment it is at the point , and give the units.        (a) A partial derivative is a limit of difference quotients, so with the data we have we approximate it by a difference quotient. Holding fixed and stepping forward in from to , The units are degrees Fahrenheit per foot. The interpretation: at the point , if the ant moves in the positive -direction while its -coordinate stays fixed, the temperature increases at a rate of about per foot.   (b) By definition , so we compute at two different values of and then take a difference quotient in . We already have , and in the same way Therefore The units are degrees Fahrenheit per foot per foot, i.e. . This says that as we move in the -direction, the rate at which the temperature rises in the -direction is itself decreasing.   (c) First we find the value of at which the ant is at . We need and indeed at , as required. Note that lies in the given interval .  Next we differentiate the path:   We also need , which we approximate from the table just as before, stepping forward in :   Now the chain rule gives The units are degrees Fahrenheit per unit of (per minute, if is measured in minutes). So the ant is cooling off at about per unit of time. This makes sense: the ant is moving slightly in the direction, which cools it a little, and it is moving in the direction, which cools it a lot. shows the situation.   The nine data points of and the ant's path. At the ant is at and its velocity is . Temperatures fall as we move up and to the left, so the ant is cooling.    A grid of nine labelled temperature readings on the x y plane, together with the ant's curved path passing through the point one comma one, and the velocity vector of the ant drawn at that point pointing up and slightly to the left.     ant(t) = (1 - log(2*t-3)\/8, 2^t\/4)                70   65  58  74  68  59  79  75  65   \\left\\langle x'(2), y'(2)\\right\\rangle    \\text{ant's path}                "
},
{
  "id": "rev-tp-4",
  "level": "2",
  "url": "worksheet-assignment-8.html#rev-tp-4",
  "type": "Worksheet Exercise",
  "number": "5.14.4",
  "title": "",
  "body": "  Compute the partial derivatives of with respect to for using both the chain rule and by plugging in and .    Using the chain rule:   Plugging in, we see and easily obtain the same partial derivatives.   "
},
{
  "id": "rev-tp-5",
  "level": "2",
  "url": "worksheet-assignment-8.html#rev-tp-5",
  "type": "Worksheet Exercise",
  "number": "5.14.5",
  "title": "True or False.",
  "body": " True or False   Consider . Then at .  Justify your answer fully: give a proof if the statement is true, or a counterexample if it is false.    True.    Writing and , we see that Now we see from the chain rule that    "
},
{
  "id": "rm2-cr-1",
  "level": "2",
  "url": "worksheet-assignment-8.html#rm2-cr-1",
  "type": "Worksheet Exercise",
  "number": "5.14.6",
  "title": "Homogeneous functions.",
  "body": " Homogeneous functions   A function is called homogeneous of degree if it satisfies the equation for all , where is a positive integer and has continuous second order derivatives.   Verify that is homogeneous of degree 3.    Show that if is homogeneous of degree then (Hint: use the Chain Rule to differentiate with respect to .)    If is homogeneous of degree , show that for .               Using the chain rule we obtain On the other hand, the homogeneity condition shows that Now we can equate the right hand sides of equations and and set to obtain the desired equation.    We take the partial -derivative of both sides of the equation (this is just plugging in and instead of and ): Hence after canceling one , and plugging in , shows the desired equation.      "
},
{
  "id": "rw21-1",
  "level": "2",
  "url": "worksheet-assignment-8.html#rw21-1",
  "type": "Worksheet Exercise",
  "number": "5.14.7",
  "title": "",
  "body": "  Let Compute and .    The dependency tree is shown in . We first compute and at we have    The tree diagram for with , , and .    A tree diagram with w at the top. Three branches lead down from w to x, y, and z. From x, two branches lead to s and t; from y, two branches lead to s and t; from z, a single branch leads to t.      By the chain rule, since , Similarly,    "
},
{
  "id": "worksheet-assignment-9",
  "level": "1",
  "url": "worksheet-assignment-9.html",
  "type": "Worksheet",
  "number": "5.15",
  "title": "Assignment 9",
  "body": " Assignment 9   These problems use the gradient to compute directional derivatives and find directions of fastest change. They then find tangent planes to a graph and to a surface, recover a gradient from a tangent plane, and use a linearization to approximate a value. If you would like to review the material first, see and .      Consider where . Compute its directional derivative at with respect to the unit vectors in (polar) directions . What about any other angle?    The function is symmetric with respect to rotations around the origin, so all the directional derivatives will be equal. Therefore it is sufficient to compute the derivative for , i.e. : Plugging in we see that this is zero. Hence the directional derivative at is in the directions , and by the same symmetry it is for every other angle as well.     True or False   If is a unit vector and has continuous second partials, then where .  Justify your answer fully: give a proof if the statement is true, or a counterexample if it is false.    True.    We have that This simplifies to Note we needed to have continuous second partials to invoke Clairaut's Theorem.     A mountain lion on a mountain   A mountain lion runs on a mountain whose height above the point is .   In which direction(s) should the mountain lion run from point so that the height is increasing at the fastest possible rate? What is this fastest rate?    In which direction(s) should the mountain lion run from point so that the height is increasing at half of the fastest possible rate?          The fastest possible rate of increase is attained in the direction of the gradient: At , this gradient is simply , and the fastest possible rate of change is the length of the gradient, i.e. .    Half of the fastest possible rate of height increase at point is . Let be a unit vector in the desired direction. Then the directional derivative is the desired rate of change of height at in the direction of ; it can be calculated using the dot product with the gradient: Thus, and must be such that is unit, i.e. , from which and . Therefore, the desired directions in which the height is increasing at a rate equal to half of the fastest possible rate are and .         Suppose that is a function of two variables and let Suppose that at a point ,    Find the direction of the maximum rate of change at .    Find the maximum rate of change at .          Using , the two conditions become Hence , and the direction of the maximum rate of change at is given by      is the maximum rate of change.         Consider the function and the point .   Find the direction in which decreases the most rapidly at .    Find the directional derivative of at in the direction given by .       The gradient is    The direction of most rapid decrease is opposite to the gradient:     The unit vector in the direction of is , so           Find an equation for the tangent plane to the graph of passing through the point .    We have and , so the tangent plane at a general point is given by   Plugging in our point , this becomes or equivalently       Find the equation of the tangent plane at the point on the surface .    Let . Then and the normal to the tangent plane is The constant is so from , the tangent plane at is      True or False   Any tangent plane to a graph must meet that graph at exactly one point.  Justify your answer fully: give a proof if the statement is true, or a counterexample if it is false.    False.    Consider the plane . The tangent plane to this graph at any point is the same as , so it meets the graph at infinitely many points.      The tangent plane to at the point is . Find .    The tangent plane to the graph of at is so once it is expanded the coefficient of is and the coefficient of is . Comparing with gives and therefore (As a check, the plane passes through :  .)      Let . Use a linearization to approximate .    The point is close to the origin, where the function is easy to work with, so we linearize at : so and . The linearization is and therefore     "
},
{
  "id": "rev-gr-1",
  "level": "2",
  "url": "worksheet-assignment-9.html#rev-gr-1",
  "type": "Worksheet Exercise",
  "number": "5.15.1",
  "title": "",
  "body": "  Consider where . Compute its directional derivative at with respect to the unit vectors in (polar) directions . What about any other angle?    The function is symmetric with respect to rotations around the origin, so all the directional derivatives will be equal. Therefore it is sufficient to compute the derivative for , i.e. : Plugging in we see that this is zero. Hence the directional derivative at is in the directions , and by the same symmetry it is for every other angle as well.   "
},
{
  "id": "rev-gr-3",
  "level": "2",
  "url": "worksheet-assignment-9.html#rev-gr-3",
  "type": "Worksheet Exercise",
  "number": "5.15.2",
  "title": "True or False.",
  "body": " True or False   If is a unit vector and has continuous second partials, then where .  Justify your answer fully: give a proof if the statement is true, or a counterexample if it is false.    True.    We have that This simplifies to Note we needed to have continuous second partials to invoke Clairaut's Theorem.   "
},
{
  "id": "rm2-gr-2",
  "level": "2",
  "url": "worksheet-assignment-9.html#rm2-gr-2",
  "type": "Worksheet Exercise",
  "number": "5.15.3",
  "title": "A mountain lion on a mountain.",
  "body": " A mountain lion on a mountain   A mountain lion runs on a mountain whose height above the point is .   In which direction(s) should the mountain lion run from point so that the height is increasing at the fastest possible rate? What is this fastest rate?    In which direction(s) should the mountain lion run from point so that the height is increasing at half of the fastest possible rate?          The fastest possible rate of increase is attained in the direction of the gradient: At , this gradient is simply , and the fastest possible rate of change is the length of the gradient, i.e. .    Half of the fastest possible rate of height increase at point is . Let be a unit vector in the desired direction. Then the directional derivative is the desired rate of change of height at in the direction of ; it can be calculated using the dot product with the gradient: Thus, and must be such that is unit, i.e. , from which and . Therefore, the desired directions in which the height is increasing at a rate equal to half of the fastest possible rate are and .      "
},
{
  "id": "rw23-3",
  "level": "2",
  "url": "worksheet-assignment-9.html#rw23-3",
  "type": "Worksheet Exercise",
  "number": "5.15.4",
  "title": "",
  "body": "  Suppose that is a function of two variables and let Suppose that at a point ,    Find the direction of the maximum rate of change at .    Find the maximum rate of change at .          Using , the two conditions become Hence , and the direction of the maximum rate of change at is given by      is the maximum rate of change.      "
},
{
  "id": "rw21-8",
  "level": "2",
  "url": "worksheet-assignment-9.html#rw21-8",
  "type": "Worksheet Exercise",
  "number": "5.15.5",
  "title": "",
  "body": "  Consider the function and the point .   Find the direction in which decreases the most rapidly at .    Find the directional derivative of at in the direction given by .       The gradient is    The direction of most rapid decrease is opposite to the gradient:     The unit vector in the direction of is , so       "
},
{
  "id": "rev-tp-1",
  "level": "2",
  "url": "worksheet-assignment-9.html#rev-tp-1",
  "type": "Worksheet Exercise",
  "number": "5.15.6",
  "title": "",
  "body": "  Find an equation for the tangent plane to the graph of passing through the point .    We have and , so the tangent plane at a general point is given by   Plugging in our point , this becomes or equivalently    "
},
{
  "id": "rs19-9",
  "level": "2",
  "url": "worksheet-assignment-9.html#rs19-9",
  "type": "Worksheet Exercise",
  "number": "5.15.7",
  "title": "",
  "body": "  Find the equation of the tangent plane at the point on the surface .    Let . Then and the normal to the tangent plane is The constant is so from , the tangent plane at is    "
},
{
  "id": "rf-8-a",
  "level": "2",
  "url": "worksheet-assignment-9.html#rf-8-a",
  "type": "Worksheet Exercise",
  "number": "5.15.8",
  "title": "True or False.",
  "body": " True or False   Any tangent plane to a graph must meet that graph at exactly one point.  Justify your answer fully: give a proof if the statement is true, or a counterexample if it is false.    False.    Consider the plane . The tangent plane to this graph at any point is the same as , so it meets the graph at infinitely many points.   "
},
{
  "id": "pp-34",
  "level": "2",
  "url": "worksheet-assignment-9.html#pp-34",
  "type": "Worksheet Exercise",
  "number": "5.15.9",
  "title": "",
  "body": "  The tangent plane to at the point is . Find .    The tangent plane to the graph of at is so once it is expanded the coefficient of is and the coefficient of is . Comparing with gives and therefore (As a check, the plane passes through :  .)   "
},
{
  "id": "pp-36",
  "level": "2",
  "url": "worksheet-assignment-9.html#pp-36",
  "type": "Worksheet Exercise",
  "number": "5.15.10",
  "title": "",
  "body": "  Let . Use a linearization to approximate .    The point is close to the origin, where the function is easy to work with, so we linearize at : so and . The linearization is and therefore    "
},
{
  "id": "worksheet-review-problems-3",
  "level": "1",
  "url": "worksheet-review-problems-3.html",
  "type": "Worksheet",
  "number": "5.16",
  "title": "Review Problems #3",
  "body": " Review Problems #3   These are problems on quadric surfaces and on the Chapter 4 topics that were not assigned in Assignments 7, 8 and 9, collected here for review. They are not assigned, but they are fair game on an exam. If you would like to review the material first, see , , , , , and .      Identify and sketch the surface .    Dividing by , we can rewrite the equation as which forces , i.e. or . Let us look at the traces:   Intersection with the plane : , a hyperbola.    Intersection with the plane : ; when , we have ellipses as intersections.    Intersection with the plane : , a hyperbola.   The surface is a hyperboloid of two sheets along the -axis, with vertices and . See .   The hyperboloid of two sheets : two bowl-shaped sheets opening along the -axis, with vertices at .    Two bowl shaped surfaces in a three dimensional coordinate system, opening away from each other along the horizontal y axis. The left sheet has its vertex at zero comma negative two comma zero and opens to the left; the right sheet has its vertex at zero comma two comma zero and opens to the right. Each sheet ends in an ellipse.         Which of These Are Hyperboloids?   None of the equations below is in standard position. Complete the square where necessary, then select every equation whose surface is a hyperboloid, of one sheet or of two.       Correct. Completing the square gives : one negative square, equal to a positive constant, so a hyperboloid of one sheet.       No. This is — every square is positive, so it is an ellipsoid.       Correct. Two negative squares against a positive constant gives a hyperboloid of two sheets.       No — and this is the trap. It has the same signs as the first option, but it equals rather than a positive constant. That degenerates the hyperboloid into an elliptic cone , the surface the two families of hyperboloids approach asymptotically.       No. The word hyperbolic is a red herring: this is linear in , so it is a hyperbolic paraboloid (a saddle) with vertex at , not a hyperboloid.      Completing the square in the first and second, Reading off the signs: one negative square against is a hyperboloid of one sheet; two negative squares against is a hyperboloid of two sheets. So the first and third are hyperboloids. The second is an ellipsoid, the fourth equals and so is a cone, and the fifth is linear in and so is a hyperbolic paraboloid.     Graphing a Parabolic Cylinder   Sketch the graph of over the rectangle , in the -plane. Why is this surface called a parabolic cylinder ?    Since the equation does not involve , every cross-section of the surface at a fixed value of is the same parabola in the -plane, opening downward from its vertex at . Sliding that parabola along the -axis from to sweeps out the surface.  Over , the parabola satisfies , with equality exactly at , so the surface touches the -plane along the two edges of the rectangular region and rises to a maximum height of along the ridge . Because it is generated by sliding a fixed curve along a straight line, rather than curving in the direction as well, it is called a parabolic cylinder , shown in .   The parabolic cylinder over the rectangle , . Every slice at a fixed is the same downward-opening parabola.    A curved sheet shaped like a downward opening parabola in the x z plane, extended without change along the y direction over a rectangular region in the x y plane, forming an arched, tunnel-like surface.         A Solid Bounded by a Cylinder and a Paraboloid   Consider the solid bounded by the three surfaces    Describe each of the three bounding surfaces.    Describe the solid region they enclose.    Describe the cross-section of the solid in the plane .        (a) The equation is the -plane. The equation is a paraboloid opening upward from its vertex at the origin. The equation is missing , so it is the infinite cylinder of radius whose axis is the -axis. The paraboloid meets that cylinder exactly where , at height .   (b) The solid consists of the points inside the cylinder lying between the flat base and the paraboloid: Near the -axis this range for is almost nothing, since there, while at the rim it is the full interval . The solid is therefore shaped like a shallow bowl carved out from underneath the paraboloid: thin at the center and rising to its full height at the cylinder wall, shown in .   (c) Setting restricts the solid's defining inequalities to and : the region under the parabola , above the -axis, between and , shown in .   The cross-section of the solid in the plane : the region under the parabola for .    A two dimensional graph in the x z plane. A shaded region lies under the upward opening parabola z equals x squared, above the x axis, between x equals negative two and x equals two.       The solid bounded by , the paraboloid , and the cylinder . The solid fills the region under the paraboloid, thin near the -axis and reaching full height where the paraboloid meets the cylinder wall.    A paraboloid opening upward from the origin, shown as a shaded bowl sitting inside a cylindrical wall of radius two. The bowl's rim meets the top of the cylinder, and a shaded disk in the x y plane forms the flat base of the solid beneath the bowl.           Consider the function Sketch the level surface of that passes through the point . Clearly label the value of on that surface, and label the coordinate axes.    The level surfaces of are the surfaces . To find which one passes through we simply evaluate: So the level surface we want is .  Now we simplify the equation of that level surface:   This is a cone. Indeed, squaring gives , which is the full double cone; but the equation forces , so we keep only the lower nappe. The vertex is at the origin, and the horizontal trace at height (with ) is the circle of radius . In other words the cone opens downwards, and the slope of every straight line drawn on it from the vertex is . The point lies on it, since . See .   The level surface , that is the downward cone . It passes through , which lies on the circle in the plane .    A cone with its vertex at the origin opening downwards around the negative z axis. The horizontal circle of radius five is drawn on it in the plane z equals negative five, and the point three, four, negative five is marked on that circle.          Sketch three level curves of including the one that passes through the point . Clearly label the value of on each curve.    First we find the level through : So one of the three curves must be .  In general the level curve is Each of these is a parabola opening along the  -axis , with vertex at the origin. If it opens to the right, and if it opens to the left. Note that the domain of excludes , so the vertex itself, the origin, must be removed from every level curve.  Let us take the three levels , and : The larger is, the wider the parabola. These are drawn in .  One more remark: the level is special. There , so the level curve is not a parabola at all but the -axis with the origin removed.   Three level curves of . The curve through is the level , which opens to the left. The origin is excluded from every level curve, since is undefined when .    Three parabolas with vertices at the origin and axes along the x axis. One opens to the left and is labelled h equals negative four; two open to the right and are labelled h equals one and h equals four. The point negative one comma two is marked on the leftward parabola.     cm4(t) = (-t^2\/4, t)  c1(t) = (t^2, t)  c4(t) = (t^2\/4, t)         (-1,2)    h=-4    h=1    h=4                   True or False   To show that the limit at a point exists, it suffices to find two paths to the point where the limits of agree.  Justify your answer fully: give a proof if the statement is true, or a counterexample if it is false.    We would have to show the limit agrees on every path, but this is not feasible.      Show that the limit does not exist:     Approaching the limit along the -axis, i.e. , we need to consider which does not exist since the numerator has limit but the denominator has limit .      Evaluate the following limit or show that the limit does not exist:     Along the line : Along the line : Since , the limit does not exist.      Show that the following limit does not exist:     Along , we have hence approaches zero as along the line . Along , we have and hence as along . Since the limits computed along two different paths are not equal, we can conclude that does not exist.     True or False   If two functions and are both continuous at the point , then the quotient is also continuous at .  Justify your answer fully: give a proof if the statement is true, or a counterexample if it is false.    Counterexample: are both continuous at . However, is not continuous at , since for example along ,        A metal plate occupies the square , , and is heated so that the temperature at the point is , measured in degrees Fahrenheit. Distances are measured in feet. The table below records some measured values of .   Measured temperatures in                    Approximate and interpret your answer, with units, in the context of the problem.    Approximate , and give its units.    An ant walks across the plate along the path Approximate the rate at which the temperature the ant feels is changing at the moment it is at the point , and give the units.        (a) Holding and stepping forward in , So at , moving in the positive -direction with held fixed, the temperature drops at a rate of about per foot.   (b) We need at a second value of : Then    (c) As in , the ant is at when , that is at , and then as required. Differentiating the path,   From the table,   By the chain rule, in degrees Fahrenheit per unit of . Here the ant is warming up : it moves in the direction, where the plate is hotter, and in the direction, where the plate is also hotter, so both contributions are positive. Compare this with , where the same computation gave a negative rate.       Let and , . Use the chain rule to compute at .    The chain rule gives   At we have and , so and . Also and . Hence        Find all points at which the direction of fastest change of the function is .    The direction of fastest change is , so we need to find all points such that . Then so Hence, the direction of fastest change is at all points on the line . See .   Level curves of , which are circles centered at . Along the line the gradient points in the direction .     c1(t) = (1 + 0.8*cos(t), 2 + 0.8*sin(t))  c2(t) = (1 + 1.6*cos(t), 2 + 1.6*sin(t))  c3(t) = (1 + 2.4*cos(t), 2 + 2.4*sin(t))             y=x+1    \\nabla f \\parallel \\langle 1,1\\rangle    (1,2)                  True or False   Let be the unit vector in the direction of . Then .  Justify your answer fully: give a proof if the statement is true, or a counterexample if it is false.    Since is a unit vector, The direction has to be a unit vector: the vector itself has length .      A metal plate is placed on the -plane in such a way that the temperature at any point is given by  C.   What is the rate of change in temperature at in the direction of ?    At , in what direction is the temperature increasing most rapidly?    At , in what direction is the temperature decreasing most rapidly?          We first compute the gradient: so . The direction vector is with , so the unit vector is . Hence     The temperature increases most rapidly in the direction of the gradient:     The temperature decreases most rapidly in the direction opposite to the gradient:          Calculate the maximum rate of change of at the point and determine the direction in which it occurs.    The gradient is so at , The direction of maximum increase is and the maximum rate of increase is       Consider the function .   Find the directions in which increases and decreases most rapidly at .    Find the derivatives of in these directions at .          The gradient is The function increases most rapidly in the direction of the gradient, and decreases most rapidly in the opposite direction,     The directional derivatives are As expected, the largest possible rate of change is and the smallest is .         Suppose the temperature (in degrees Celsius) at a point is given by , where is a continuous function that has continuous partial derivatives, and distances in the -plane are measured in meters. We are given the following information about at the point :     C,    the derivative of at obtains its smallest (i.e. most negative) value in the direction toward the point  ,    the derivative of at in the direction of the vector  is  C\/m.      Find the derivative of at in the direction toward the point  .    If you start at and move along a straight path toward the point , approximately how far will you have to go in this direction until the temperature reaches  C?       First we determine at . The derivative is most negative in the direction of , and the direction from toward is Hence is a positive multiple of , i.e. for some .  The third piece of information fixes . The unit vector in the direction of is , since , so Therefore      The direction from toward is , whose length is , so the unit vector is and     The temperature must rise from  C to  C, i.e.  C, and along this direction it rises at approximately  C per meter. Using the linear approximation , where is the distance travelled,          In the -plane, the temperature at the point is given by . You're at where the temperature is . Brrrr!   In what direction should you go, from , in order to warm up the fastest?    What is the directional derivative in that direction at the point ?    If you walk units in that direction, by about how many degrees will you warm up?          A function increases fastest in the direction of its gradient: So head in the direction (equivalently, the unit vector ).    In the direction of the gradient, the directional derivative equals the length of the gradient:     The directional derivative is the rate of change of temperature per unit of distance travelled, so by the linear approximation          A sheet of metal of varying density occupies the -plane. At the point , the density is . We move away from the point in the direction . Use the directional derivative to estimate about how far we'll have to go for the density to increase by .    Let . Then The given direction is already a unit vector, since , so   So the density increases at about units of density per unit of distance. To gain units of density we therefore need to travel approximately     The problem that closes this set repeats the three questions of in a different physical setting: find the direction of most rapid decrease, the rate along a prescribed direction, and the directions of no change.   The Fall Line on a Ski Slope   A mountainside has elevation, in feet, with and in feet. A skier stands at . Her gravitational potential energy is , so the downhill force she feels is a positive multiple of .     Find the fall line , the unit vector of steepest descent, and the grade of the slope there, expressed as a percent (feet dropped per hundred feet travelled).    A traverse is a route on which she neither climbs nor descends. Find the two unit vectors that accomplish this.    She wants a gentler line of exactly grade. Using , find the angle between her heading and the fall line.           , so . Steepest descent is along , and , a grade of about .     , tangent to the contour line of constant elevation through .     , so off the fall line, on either side.       Part (a) says the grade is . Here is what that number is, on the hill itself. The vertical plane through in the direction cuts the surface in the gold curve; the red line is that curve's tangent at ; and is the angle it makes with the horizontal. Since , the grade is the tangent of that angle. Swing with the slider: is largest along the fall line, where and , and it closes to nothing along the contour, where the tangent line lies flat.       The mountainside . Compare the fall line, the level traverse, and the line. Watch the grade readout drift away from as the skier leaves , since the angle in part (c) is computed at only.           is a nice function of and (i.e. is continuous and its partials exist). In are shown the level curves .   Let . Estimate .    Estimate .    Draw on the diagram a unit vector pointing in the same direction as .    At , draw a unit vector and label it , such that .    Estimate .    Which appears bigger, or ?      Level curves of at the values . The marked point is the highest point of the curve; lies midway between the and curves; lies midway between the and curves.     c0(t) = (t, -0.30 + 2.2\/((1 + exp(-(t-1)\/0.55))*(1 + exp((t-4.2)\/0.9))))  c2(t) = (t, -0.08 + 2.2\/((1 + exp(-(t-1)\/0.55))*(1 + exp((t-4.2)\/0.9))))  c4(t) = (t, 0.17 + 2.2\/((1 + exp(-(t-1)\/0.55))*(1 + exp((t-4.2)\/0.9))))  c6(t) = (t, 0.75 + 2.2\/((1 + exp(-(t-1)\/0.55))*(1 + exp((t-4.2)\/0.9))))  c8(t) = (t, 1.88 + 2.2\/((1 + exp(-(t-1)\/0.55))*(1 + exp((t-4.2)\/0.9))))  c10(t) = (t, 2.98 + 2.2\/((1 + exp(-(t-1)\/0.55))*(1 + exp((t-4.2)\/0.9))))  c12(t) = (t, 3.90 + 2.2\/((1 + exp(-(t-1)\/0.55))*(1 + exp((t-4.2)\/0.9))))                 P    Q    R       f=12    f=10    f=8    f=6    f=4    f=2    f=0                    The directional derivative tells us roughly how much increases if we move one unit from in the direction , i.e. diagonally up and to the right at . Starting at and moving one unit that way lands us near , which is about two contours further along, and each contour step is spread over roughly one unit of travel. Reading the map,     At the level curve through that point is climbing at roughly , i.e. the level curve is parallel to . Moving along a level curve does not change the value of , so     The gradient is perpendicular to the level curve and points in the direction of increase . At the level curve runs up and to the right at about , and increases as we move upward, so points up and to the left , i.e. in the direction . See .    We need any direction of decrease at , i.e. any direction pointing toward the lower-valued level curves (toward , not away from it). Since the level curves below have smaller values, (straight down) works. See .     sits at the very top of its level curve, where the curve is horizontal . Walking in the direction from therefore keeps us on the same level curve for a while, so does not change to first order:      measures how fast changes as we move straight up, which is large where the contours are close together and small where they are far apart. At we only have to go up about units to move from one contour to the next, so . At we must go up about unit for the same change, so . Hence is bigger.      The vectors asked for in parts C and D: points perpendicular to the level curve toward increasing , while at points toward decreasing .     c0(t) = (t, -0.30 + 2.2\/((1 + exp(-(t-1)\/0.55))*(1 + exp((t-4.2)\/0.9))))  c2(t) = (t, -0.08 + 2.2\/((1 + exp(-(t-1)\/0.55))*(1 + exp((t-4.2)\/0.9))))  c4(t) = (t, 0.17 + 2.2\/((1 + exp(-(t-1)\/0.55))*(1 + exp((t-4.2)\/0.9))))  c6(t) = (t, 0.75 + 2.2\/((1 + exp(-(t-1)\/0.55))*(1 + exp((t-4.2)\/0.9))))  c8(t) = (t, 1.88 + 2.2\/((1 + exp(-(t-1)\/0.55))*(1 + exp((t-4.2)\/0.9))))  c10(t) = (t, 2.98 + 2.2\/((1 + exp(-(t-1)\/0.55))*(1 + exp((t-4.2)\/0.9))))  c12(t) = (t, 3.90 + 2.2\/((1 + exp(-(t-1)\/0.55))*(1 + exp((t-4.2)\/0.9))))                \\nabla f(1,2)    u_2    P                The next two problems repeat the three questions of in two more physical settings: find the direction of most rapid decrease, the rate along a prescribed direction, and the directions of no change.   Electric Potential on a Coated Plate   The electric potential on a thin coated plate, in volts, is with and in centimeters. Consider the point .     Find at and the electric field there. Along which unit vector does the potential drop most rapidly, and at what rate?    A test charge is nudged along . Compute at .    Find the two unit vectors along which the potential does not change, and name the curve they are tangent to.           , so and V\/cm. The potential drops fastest along , at the rate V\/cm.     in V\/cm. The potential rises slightly along this heading.     . These are tangent to the equipotential ellipse through , and they are orthogonal to , as they must be.       The potential on the plate. One route holds V along the equipotential ; the other follows a field line, on which at every point.        Sailing the Isobars of a Low   Near the center of a low-pressure system the sea-level pressure, in millibars, is modeled by with and in miles from the center of the low. A ship sits at .     Find the pressure at the ship and there. The pressure-gradient force per unit volume of air is a positive multiple of ; in which unit direction does it push, and what is in millibars per mile?    A second ship 40 miles from the center reports a stronger wind. Using this model, explain why supports that report.    The captain decides to hold a constant barometer reading. Give the two possible unit headings at , and describe the shape of the full route.           mb, and gives . The force points along , that is, inward toward the low, and mb\/mi.    Here grows linearly with distance from the center, so at 40 miles it is mb\/mi, nearly double the value at the first ship. (Real storms reverse this trend close to the eye; the model is only reasonable over a limited annulus.)     . Since the level curves of are the circles , holding the barometer steady means circling the storm at a fixed radius of miles.     Use the interactive figure to explore the problem further geometrically, switching between the two headings and watching how the barometer responds as the ship moves.    The pressure field around a low. One heading circles the eye at constant mb; the other runs outward along . The distance readout shows why grows with radius.         Find a parametric equation for a line contained in the tangent plane to the graph of at the point . (Any line will suffice.)    The tangent plane to the graph of at this point is . Note that the point lies on this plane, and the plane has normal vector . Any vector orthogonal to the normal vector will point along this plane. By inspection, we see that so the vector points along the plane. Thus is the direction vector of a line pointing along this plane. Combining this with the point on the plane that we have already found, we see that the line is contained in the tangent plane. We could find other lines contained in the plane by making different choices of direction vector. See .   The tangent plane to the graph of at , its normal vector , and the line contained in the plane.    A three dimensional coordinate system showing a tilted shaded parallelogram that represents the tangent plane. A red point P zero at pi over two comma one comma zero lies in the middle of the plane. A blue arrow perpendicular to the plane at P zero is the normal vector n, and a dark red line through P zero lying inside the plane is the line r of t.          Let be a sphere centered at the origin in , and consider any point on . Show that the vector is orthogonal to the tangent plane to at .    Let be the radius of the sphere, and write . Assume for the moment that lies on the top half of the sphere (i.e. ). Note that the top half of the sphere is the same as the graph of the function . We can compute so that the tangent plane to the graph at (which is the same as the tangent plane to at ) is given by   We can rewrite this as where we use the fact that to simplify things. From this we see that is a normal vector to the tangent plane. But , so this is exactly what we needed to show. See .  A similar argument (with in place of ) works when is on the bottom half of the sphere (i.e. ). When , we have to use a sideways graph of some function like , but other than that, pretty much everything is the same.   The vector from the center of the sphere to the point is a normal vector to the tangent plane to at .    A sphere centered at the origin O, drawn with a dashed equator. A point P sits on the upper right of the sphere. An arrow from O through P continues past the surface, and a small shaded parallelogram at P, perpendicular to the arrow, represents the tangent plane. A right angle marker at P shows that the vector O P is orthogonal to the tangent plane.          Find the equation of the tangent plane to the sphere at .    Write the sphere as the level surface . The gradient is normal to the level surface: Hence the tangent plane is which simplifies to . (Notice that the normal vector is parallel to the position vector , exactly as we proved for spheres centered at the origin.)       You measure the magnitude of a force to be , but there could be an error of at most . You measure a mass to be with an error of at most . You are trying to use these two to approximate the magnitude of the acceleration . We have . Use the principle of the differential to find an upper bound on the absolute value of the error when assuming .    Treat as a function of the two measured quantities, . Its differential is At the measured values and (where indeed ), the coefficients are and .  Taking absolute values and using the triangle inequality with the worst-case errors and , So the error in the value is at most about .      Let , and note that . Use an appropriate partial derivative to approximate .    Only changes, by , so we need . Treating as a constant and using the chain rule,   At the point we have and , so   Therefore The exact value is , so again the approximation is quite good.       Let and note that . Use an appropriate partial derivative to approximate .    We move from to . Only changes, and it changes by so the partial derivative we need is . Writing ,   At we have and , so   The linear approximation is   As a check, the exact value is , so the approximation is good to about .      True or False   If every directional derivative exists at a point , then must be continuous at .  Justify your answer fully: give a proof if the statement is true, or a counterexample if it is false.    False, and the failure is dramatic. Let For a unit vector with , and when . So every directional derivative exists. Yet along the parabola , which depends on — different parabolas approach different values, so does not exist and is not continuous at the origin. Existence of directional derivatives is a statement about behavior along straight lines only; continuity requires control along every approach.     Find the Error   Below is a student's computation of the derivative of at the point in the direction of . Exactly one line contains the error. Click on that line.    Not quite. Check each line against the one before it, and ask which kind of vector the directional-derivative formula needs. The solution below explains the error.       So the directional derivative equals .    The error is in the third line. The formula requires a unit vector. Since , the correct direction is , giving not . Lines 1, 2 and 4 are each correct given the line before them: line 4 faithfully reports the (wrong) number produced by line 3.    "
},
{
  "id": "rs19-3",
  "level": "2",
  "url": "worksheet-review-problems-3.html#rs19-3",
  "type": "Worksheet Exercise",
  "number": "5.16.1",
  "title": "",
  "body": "  Identify and sketch the surface .    Dividing by , we can rewrite the equation as which forces , i.e. or . Let us look at the traces:   Intersection with the plane : , a hyperbola.    Intersection with the plane : ; when , we have ellipses as intersections.    Intersection with the plane : , a hyperbola.   The surface is a hyperboloid of two sheets along the -axis, with vertices and . See .   The hyperboloid of two sheets : two bowl-shaped sheets opening along the -axis, with vertices at .    Two bowl shaped surfaces in a three dimensional coordinate system, opening away from each other along the horizontal y axis. The left sheet has its vertex at zero comma negative two comma zero and opens to the left; the right sheet has its vertex at zero comma two comma zero and opens to the right. Each sheet ends in an ellipse.       "
},
{
  "id": "rs-multiselect-quadrics",
  "level": "2",
  "url": "worksheet-review-problems-3.html#rs-multiselect-quadrics",
  "type": "Worksheet Exercise",
  "number": "5.16.2",
  "title": "Which of These Are Hyperboloids?",
  "body": " Which of These Are Hyperboloids?   None of the equations below is in standard position. Complete the square where necessary, then select every equation whose surface is a hyperboloid, of one sheet or of two.       Correct. Completing the square gives : one negative square, equal to a positive constant, so a hyperboloid of one sheet.       No. This is — every square is positive, so it is an ellipsoid.       Correct. Two negative squares against a positive constant gives a hyperboloid of two sheets.       No — and this is the trap. It has the same signs as the first option, but it equals rather than a positive constant. That degenerates the hyperboloid into an elliptic cone , the surface the two families of hyperboloids approach asymptotically.       No. The word hyperbolic is a red herring: this is linear in , so it is a hyperbolic paraboloid (a saddle) with vertex at , not a hyperboloid.      Completing the square in the first and second, Reading off the signs: one negative square against is a hyperboloid of one sheet; two negative squares against is a hyperboloid of two sheets. So the first and third are hyperboloids. The second is an ellipsoid, the fourth equals and so is a cone, and the fifth is linear in and so is a hyperbolic paraboloid.   "
},
{
  "id": "ex-3d-parabolic-cylinder",
  "level": "2",
  "url": "worksheet-review-problems-3.html#ex-3d-parabolic-cylinder",
  "type": "Worksheet Exercise",
  "number": "5.16.3",
  "title": "Graphing a Parabolic Cylinder.",
  "body": " Graphing a Parabolic Cylinder   Sketch the graph of over the rectangle , in the -plane. Why is this surface called a parabolic cylinder ?    Since the equation does not involve , every cross-section of the surface at a fixed value of is the same parabola in the -plane, opening downward from its vertex at . Sliding that parabola along the -axis from to sweeps out the surface.  Over , the parabola satisfies , with equality exactly at , so the surface touches the -plane along the two edges of the rectangular region and rises to a maximum height of along the ridge . Because it is generated by sliding a fixed curve along a straight line, rather than curving in the direction as well, it is called a parabolic cylinder , shown in .   The parabolic cylinder over the rectangle , . Every slice at a fixed is the same downward-opening parabola.    A curved sheet shaped like a downward opening parabola in the x z plane, extended without change along the y direction over a rectangular region in the x y plane, forming an arched, tunnel-like surface.       "
},
{
  "id": "ex-3d-cylinder-paraboloid-solid",
  "level": "2",
  "url": "worksheet-review-problems-3.html#ex-3d-cylinder-paraboloid-solid",
  "type": "Worksheet Exercise",
  "number": "5.16.4",
  "title": "A Solid Bounded by a Cylinder and a Paraboloid.",
  "body": " A Solid Bounded by a Cylinder and a Paraboloid   Consider the solid bounded by the three surfaces    Describe each of the three bounding surfaces.    Describe the solid region they enclose.    Describe the cross-section of the solid in the plane .        (a) The equation is the -plane. The equation is a paraboloid opening upward from its vertex at the origin. The equation is missing , so it is the infinite cylinder of radius whose axis is the -axis. The paraboloid meets that cylinder exactly where , at height .   (b) The solid consists of the points inside the cylinder lying between the flat base and the paraboloid: Near the -axis this range for is almost nothing, since there, while at the rim it is the full interval . The solid is therefore shaped like a shallow bowl carved out from underneath the paraboloid: thin at the center and rising to its full height at the cylinder wall, shown in .   (c) Setting restricts the solid's defining inequalities to and : the region under the parabola , above the -axis, between and , shown in .   The cross-section of the solid in the plane : the region under the parabola for .    A two dimensional graph in the x z plane. A shaded region lies under the upward opening parabola z equals x squared, above the x axis, between x equals negative two and x equals two.       The solid bounded by , the paraboloid , and the cylinder . The solid fills the region under the paraboloid, thin near the -axis and reaching full height where the paraboloid meets the cylinder wall.    A paraboloid opening upward from the origin, shown as a shaded bowl sitting inside a cylindrical wall of radius two. The bowl's rim meets the top of the cylinder, and a shaded disk in the x y plane forms the flat base of the solid beneath the bowl.       "
},
{
  "id": "q1-1",
  "level": "2",
  "url": "worksheet-review-problems-3.html#q1-1",
  "type": "Worksheet Exercise",
  "number": "5.16.5",
  "title": "",
  "body": "  Consider the function Sketch the level surface of that passes through the point . Clearly label the value of on that surface, and label the coordinate axes.    The level surfaces of are the surfaces . To find which one passes through we simply evaluate: So the level surface we want is .  Now we simplify the equation of that level surface:   This is a cone. Indeed, squaring gives , which is the full double cone; but the equation forces , so we keep only the lower nappe. The vertex is at the origin, and the horizontal trace at height (with ) is the circle of radius . In other words the cone opens downwards, and the slope of every straight line drawn on it from the vertex is . The point lies on it, since . See .   The level surface , that is the downward cone . It passes through , which lies on the circle in the plane .    A cone with its vertex at the origin opening downwards around the negative z axis. The horizontal circle of radius five is drawn on it in the plane z equals negative five, and the point three, four, negative five is marked on that circle.       "
},
{
  "id": "q2-1",
  "level": "2",
  "url": "worksheet-review-problems-3.html#q2-1",
  "type": "Worksheet Exercise",
  "number": "5.16.6",
  "title": "",
  "body": "  Sketch three level curves of including the one that passes through the point . Clearly label the value of on each curve.    First we find the level through : So one of the three curves must be .  In general the level curve is Each of these is a parabola opening along the  -axis , with vertex at the origin. If it opens to the right, and if it opens to the left. Note that the domain of excludes , so the vertex itself, the origin, must be removed from every level curve.  Let us take the three levels , and : The larger is, the wider the parabola. These are drawn in .  One more remark: the level is special. There , so the level curve is not a parabola at all but the -axis with the origin removed.   Three level curves of . The curve through is the level , which opens to the left. The origin is excluded from every level curve, since is undefined when .    Three parabolas with vertices at the origin and axes along the x axis. One opens to the left and is labelled h equals negative four; two open to the right and are labelled h equals one and h equals four. The point negative one comma two is marked on the leftward parabola.     cm4(t) = (-t^2\/4, t)  c1(t) = (t^2, t)  c4(t) = (t^2\/4, t)         (-1,2)    h=-4    h=1    h=4                 "
},
{
  "id": "rm2-lim-1-b",
  "level": "2",
  "url": "worksheet-review-problems-3.html#rm2-lim-1-b",
  "type": "Worksheet Exercise",
  "number": "5.16.7",
  "title": "True or False.",
  "body": " True or False   To show that the limit at a point exists, it suffices to find two paths to the point where the limits of agree.  Justify your answer fully: give a proof if the statement is true, or a counterexample if it is false.    We would have to show the limit agrees on every path, but this is not feasible.   "
},
{
  "id": "rm2-lim-2",
  "level": "2",
  "url": "worksheet-review-problems-3.html#rm2-lim-2",
  "type": "Worksheet Exercise",
  "number": "5.16.8",
  "title": "",
  "body": "  Show that the limit does not exist:     Approaching the limit along the -axis, i.e. , we need to consider which does not exist since the numerator has limit but the denominator has limit .   "
},
{
  "id": "rf-3",
  "level": "2",
  "url": "worksheet-review-problems-3.html#rf-3",
  "type": "Worksheet Exercise",
  "number": "5.16.9",
  "title": "",
  "body": "  Evaluate the following limit or show that the limit does not exist:     Along the line : Along the line : Since , the limit does not exist.   "
},
{
  "id": "rs19-6",
  "level": "2",
  "url": "worksheet-review-problems-3.html#rs19-6",
  "type": "Worksheet Exercise",
  "number": "5.16.10",
  "title": "",
  "body": "  Show that the following limit does not exist:     Along , we have hence approaches zero as along the line . Along , we have and hence as along . Since the limits computed along two different paths are not equal, we can conclude that does not exist.   "
},
{
  "id": "rf-8-c",
  "level": "2",
  "url": "worksheet-review-problems-3.html#rf-8-c",
  "type": "Worksheet Exercise",
  "number": "5.16.11",
  "title": "True or False.",
  "body": " True or False   If two functions and are both continuous at the point , then the quotient is also continuous at .  Justify your answer fully: give a proof if the statement is true, or a counterexample if it is false.    Counterexample: are both continuous at . However, is not continuous at , since for example along ,    "
},
{
  "id": "q2-3",
  "level": "2",
  "url": "worksheet-review-problems-3.html#q2-3",
  "type": "Worksheet Exercise",
  "number": "5.16.12",
  "title": "",
  "body": "  A metal plate occupies the square , , and is heated so that the temperature at the point is , measured in degrees Fahrenheit. Distances are measured in feet. The table below records some measured values of .   Measured temperatures in                    Approximate and interpret your answer, with units, in the context of the problem.    Approximate , and give its units.    An ant walks across the plate along the path Approximate the rate at which the temperature the ant feels is changing at the moment it is at the point , and give the units.        (a) Holding and stepping forward in , So at , moving in the positive -direction with held fixed, the temperature drops at a rate of about per foot.   (b) We need at a second value of : Then    (c) As in , the ant is at when , that is at , and then as required. Differentiating the path,   From the table,   By the chain rule, in degrees Fahrenheit per unit of . Here the ant is warming up : it moves in the direction, where the plate is hotter, and in the direction, where the plate is also hotter, so both contributions are positive. Compare this with , where the same computation gave a negative rate.   "
},
{
  "id": "pp-29",
  "level": "2",
  "url": "worksheet-review-problems-3.html#pp-29",
  "type": "Worksheet Exercise",
  "number": "5.16.13",
  "title": "",
  "body": "  Let and , . Use the chain rule to compute at .    The chain rule gives   At we have and , so and . Also and . Hence    "
},
{
  "id": "rev-gr-2",
  "level": "2",
  "url": "worksheet-review-problems-3.html#rev-gr-2",
  "type": "Worksheet Exercise",
  "number": "5.16.14",
  "title": "",
  "body": "  Find all points at which the direction of fastest change of the function is .    The direction of fastest change is , so we need to find all points such that . Then so Hence, the direction of fastest change is at all points on the line . See .   Level curves of , which are circles centered at . Along the line the gradient points in the direction .     c1(t) = (1 + 0.8*cos(t), 2 + 0.8*sin(t))  c2(t) = (1 + 1.6*cos(t), 2 + 1.6*sin(t))  c3(t) = (1 + 2.4*cos(t), 2 + 2.4*sin(t))             y=x+1    \\nabla f \\parallel \\langle 1,1\\rangle    (1,2)                "
},
{
  "id": "rm2-gr-1",
  "level": "2",
  "url": "worksheet-review-problems-3.html#rm2-gr-1",
  "type": "Worksheet Exercise",
  "number": "5.16.15",
  "title": "True or False.",
  "body": " True or False   Let be the unit vector in the direction of . Then .  Justify your answer fully: give a proof if the statement is true, or a counterexample if it is false.    Since is a unit vector, The direction has to be a unit vector: the vector itself has length .   "
},
{
  "id": "rf-6",
  "level": "2",
  "url": "worksheet-review-problems-3.html#rf-6",
  "type": "Worksheet Exercise",
  "number": "5.16.16",
  "title": "",
  "body": "  A metal plate is placed on the -plane in such a way that the temperature at any point is given by  C.   What is the rate of change in temperature at in the direction of ?    At , in what direction is the temperature increasing most rapidly?    At , in what direction is the temperature decreasing most rapidly?          We first compute the gradient: so . The direction vector is with , so the unit vector is . Hence     The temperature increases most rapidly in the direction of the gradient:     The temperature decreases most rapidly in the direction opposite to the gradient:       "
},
{
  "id": "rs19-7",
  "level": "2",
  "url": "worksheet-review-problems-3.html#rs19-7",
  "type": "Worksheet Exercise",
  "number": "5.16.17",
  "title": "",
  "body": "  Calculate the maximum rate of change of at the point and determine the direction in which it occurs.    The gradient is so at , The direction of maximum increase is and the maximum rate of increase is    "
},
{
  "id": "rw22-7",
  "level": "2",
  "url": "worksheet-review-problems-3.html#rw22-7",
  "type": "Worksheet Exercise",
  "number": "5.16.18",
  "title": "",
  "body": "  Consider the function .   Find the directions in which increases and decreases most rapidly at .    Find the derivatives of in these directions at .          The gradient is The function increases most rapidly in the direction of the gradient, and decreases most rapidly in the opposite direction,     The directional derivatives are As expected, the largest possible rate of change is and the smallest is .      "
},
{
  "id": "rw17-8",
  "level": "2",
  "url": "worksheet-review-problems-3.html#rw17-8",
  "type": "Worksheet Exercise",
  "number": "5.16.19",
  "title": "",
  "body": "  Suppose the temperature (in degrees Celsius) at a point is given by , where is a continuous function that has continuous partial derivatives, and distances in the -plane are measured in meters. We are given the following information about at the point :     C,    the derivative of at obtains its smallest (i.e. most negative) value in the direction toward the point  ,    the derivative of at in the direction of the vector  is  C\/m.      Find the derivative of at in the direction toward the point  .    If you start at and move along a straight path toward the point , approximately how far will you have to go in this direction until the temperature reaches  C?       First we determine at . The derivative is most negative in the direction of , and the direction from toward is Hence is a positive multiple of , i.e. for some .  The third piece of information fixes . The unit vector in the direction of is , since , so Therefore      The direction from toward is , whose length is , so the unit vector is and     The temperature must rise from  C to  C, i.e.  C, and along this direction it rises at approximately  C per meter. Using the linear approximation , where is the distance travelled,       "
},
{
  "id": "pp-30",
  "level": "2",
  "url": "worksheet-review-problems-3.html#pp-30",
  "type": "Worksheet Exercise",
  "number": "5.16.20",
  "title": "",
  "body": "  In the -plane, the temperature at the point is given by . You're at where the temperature is . Brrrr!   In what direction should you go, from , in order to warm up the fastest?    What is the directional derivative in that direction at the point ?    If you walk units in that direction, by about how many degrees will you warm up?          A function increases fastest in the direction of its gradient: So head in the direction (equivalently, the unit vector ).    In the direction of the gradient, the directional derivative equals the length of the gradient:     The directional derivative is the rate of change of temperature per unit of distance travelled, so by the linear approximation       "
},
{
  "id": "pp-32",
  "level": "2",
  "url": "worksheet-review-problems-3.html#pp-32",
  "type": "Worksheet Exercise",
  "number": "5.16.21",
  "title": "",
  "body": "  A sheet of metal of varying density occupies the -plane. At the point , the density is . We move away from the point in the direction . Use the directional derivative to estimate about how far we'll have to go for the density to increase by .    Let . Then The given direction is already a unit vector, since , so   So the density increases at about units of density per unit of distance. To gain units of density we therefore need to travel approximately    "
},
{
  "id": "ex-fall-line",
  "level": "2",
  "url": "worksheet-review-problems-3.html#ex-fall-line",
  "type": "Worksheet Exercise",
  "number": "5.16.22",
  "title": "The Fall Line on a Ski Slope.",
  "body": " The Fall Line on a Ski Slope   A mountainside has elevation, in feet, with and in feet. A skier stands at . Her gravitational potential energy is , so the downhill force she feels is a positive multiple of .     Find the fall line , the unit vector of steepest descent, and the grade of the slope there, expressed as a percent (feet dropped per hundred feet travelled).    A traverse is a route on which she neither climbs nor descends. Find the two unit vectors that accomplish this.    She wants a gentler line of exactly grade. Using , find the angle between her heading and the fall line.           , so . Steepest descent is along , and , a grade of about .     , tangent to the contour line of constant elevation through .     , so off the fall line, on either side.       Part (a) says the grade is . Here is what that number is, on the hill itself. The vertical plane through in the direction cuts the surface in the gold curve; the red line is that curve's tangent at ; and is the angle it makes with the horizontal. Since , the grade is the tangent of that angle. Swing with the slider: is largest along the fall line, where and , and it closes to nothing along the contour, where the tangent line lies flat.       The mountainside . Compare the fall line, the level traverse, and the line. Watch the grade readout drift away from as the skier leaves , since the angle in part (c) is computed at only.      "
},
{
  "id": "pp-31",
  "level": "2",
  "url": "worksheet-review-problems-3.html#pp-31",
  "type": "Worksheet Exercise",
  "number": "5.16.23",
  "title": "",
  "body": "   is a nice function of and (i.e. is continuous and its partials exist). In are shown the level curves .   Let . Estimate .    Estimate .    Draw on the diagram a unit vector pointing in the same direction as .    At , draw a unit vector and label it , such that .    Estimate .    Which appears bigger, or ?      Level curves of at the values . The marked point is the highest point of the curve; lies midway between the and curves; lies midway between the and curves.     c0(t) = (t, -0.30 + 2.2\/((1 + exp(-(t-1)\/0.55))*(1 + exp((t-4.2)\/0.9))))  c2(t) = (t, -0.08 + 2.2\/((1 + exp(-(t-1)\/0.55))*(1 + exp((t-4.2)\/0.9))))  c4(t) = (t, 0.17 + 2.2\/((1 + exp(-(t-1)\/0.55))*(1 + exp((t-4.2)\/0.9))))  c6(t) = (t, 0.75 + 2.2\/((1 + exp(-(t-1)\/0.55))*(1 + exp((t-4.2)\/0.9))))  c8(t) = (t, 1.88 + 2.2\/((1 + exp(-(t-1)\/0.55))*(1 + exp((t-4.2)\/0.9))))  c10(t) = (t, 2.98 + 2.2\/((1 + exp(-(t-1)\/0.55))*(1 + exp((t-4.2)\/0.9))))  c12(t) = (t, 3.90 + 2.2\/((1 + exp(-(t-1)\/0.55))*(1 + exp((t-4.2)\/0.9))))                 P    Q    R       f=12    f=10    f=8    f=6    f=4    f=2    f=0                    The directional derivative tells us roughly how much increases if we move one unit from in the direction , i.e. diagonally up and to the right at . Starting at and moving one unit that way lands us near , which is about two contours further along, and each contour step is spread over roughly one unit of travel. Reading the map,     At the level curve through that point is climbing at roughly , i.e. the level curve is parallel to . Moving along a level curve does not change the value of , so     The gradient is perpendicular to the level curve and points in the direction of increase . At the level curve runs up and to the right at about , and increases as we move upward, so points up and to the left , i.e. in the direction . See .    We need any direction of decrease at , i.e. any direction pointing toward the lower-valued level curves (toward , not away from it). Since the level curves below have smaller values, (straight down) works. See .     sits at the very top of its level curve, where the curve is horizontal . Walking in the direction from therefore keeps us on the same level curve for a while, so does not change to first order:      measures how fast changes as we move straight up, which is large where the contours are close together and small where they are far apart. At we only have to go up about units to move from one contour to the next, so . At we must go up about unit for the same change, so . Hence is bigger.      The vectors asked for in parts C and D: points perpendicular to the level curve toward increasing , while at points toward decreasing .     c0(t) = (t, -0.30 + 2.2\/((1 + exp(-(t-1)\/0.55))*(1 + exp((t-4.2)\/0.9))))  c2(t) = (t, -0.08 + 2.2\/((1 + exp(-(t-1)\/0.55))*(1 + exp((t-4.2)\/0.9))))  c4(t) = (t, 0.17 + 2.2\/((1 + exp(-(t-1)\/0.55))*(1 + exp((t-4.2)\/0.9))))  c6(t) = (t, 0.75 + 2.2\/((1 + exp(-(t-1)\/0.55))*(1 + exp((t-4.2)\/0.9))))  c8(t) = (t, 1.88 + 2.2\/((1 + exp(-(t-1)\/0.55))*(1 + exp((t-4.2)\/0.9))))  c10(t) = (t, 2.98 + 2.2\/((1 + exp(-(t-1)\/0.55))*(1 + exp((t-4.2)\/0.9))))  c12(t) = (t, 3.90 + 2.2\/((1 + exp(-(t-1)\/0.55))*(1 + exp((t-4.2)\/0.9))))                \\nabla f(1,2)    u_2    P               "
},
{
  "id": "ex-electrostatic-plate",
  "level": "2",
  "url": "worksheet-review-problems-3.html#ex-electrostatic-plate",
  "type": "Worksheet Exercise",
  "number": "5.16.24",
  "title": "Electric Potential on a Coated Plate.",
  "body": " Electric Potential on a Coated Plate   The electric potential on a thin coated plate, in volts, is with and in centimeters. Consider the point .     Find at and the electric field there. Along which unit vector does the potential drop most rapidly, and at what rate?    A test charge is nudged along . Compute at .    Find the two unit vectors along which the potential does not change, and name the curve they are tangent to.           , so and V\/cm. The potential drops fastest along , at the rate V\/cm.     in V\/cm. The potential rises slightly along this heading.     . These are tangent to the equipotential ellipse through , and they are orthogonal to , as they must be.       The potential on the plate. One route holds V along the equipotential ; the other follows a field line, on which at every point.      "
},
{
  "id": "ex-isobars-low",
  "level": "2",
  "url": "worksheet-review-problems-3.html#ex-isobars-low",
  "type": "Worksheet Exercise",
  "number": "5.16.25",
  "title": "Sailing the Isobars of a Low.",
  "body": " Sailing the Isobars of a Low   Near the center of a low-pressure system the sea-level pressure, in millibars, is modeled by with and in miles from the center of the low. A ship sits at .     Find the pressure at the ship and there. The pressure-gradient force per unit volume of air is a positive multiple of ; in which unit direction does it push, and what is in millibars per mile?    A second ship 40 miles from the center reports a stronger wind. Using this model, explain why supports that report.    The captain decides to hold a constant barometer reading. Give the two possible unit headings at , and describe the shape of the full route.           mb, and gives . The force points along , that is, inward toward the low, and mb\/mi.    Here grows linearly with distance from the center, so at 40 miles it is mb\/mi, nearly double the value at the first ship. (Real storms reverse this trend close to the eye; the model is only reasonable over a limited annulus.)     . Since the level curves of are the circles , holding the barometer steady means circling the storm at a fixed radius of miles.     Use the interactive figure to explore the problem further geometrically, switching between the two headings and watching how the barometer responds as the ship moves.    The pressure field around a low. One heading circles the eye at constant mb; the other runs outward along . The distance readout shows why grows with radius.      "
},
{
  "id": "rev-tp-2",
  "level": "2",
  "url": "worksheet-review-problems-3.html#rev-tp-2",
  "type": "Worksheet Exercise",
  "number": "5.16.26",
  "title": "",
  "body": "  Find a parametric equation for a line contained in the tangent plane to the graph of at the point . (Any line will suffice.)    The tangent plane to the graph of at this point is . Note that the point lies on this plane, and the plane has normal vector . Any vector orthogonal to the normal vector will point along this plane. By inspection, we see that so the vector points along the plane. Thus is the direction vector of a line pointing along this plane. Combining this with the point on the plane that we have already found, we see that the line is contained in the tangent plane. We could find other lines contained in the plane by making different choices of direction vector. See .   The tangent plane to the graph of at , its normal vector , and the line contained in the plane.    A three dimensional coordinate system showing a tilted shaded parallelogram that represents the tangent plane. A red point P zero at pi over two comma one comma zero lies in the middle of the plane. A blue arrow perpendicular to the plane at P zero is the normal vector n, and a dark red line through P zero lying inside the plane is the line r of t.       "
},
{
  "id": "rev-tp-3",
  "level": "2",
  "url": "worksheet-review-problems-3.html#rev-tp-3",
  "type": "Worksheet Exercise",
  "number": "5.16.27",
  "title": "",
  "body": "  Let be a sphere centered at the origin in , and consider any point on . Show that the vector is orthogonal to the tangent plane to at .    Let be the radius of the sphere, and write . Assume for the moment that lies on the top half of the sphere (i.e. ). Note that the top half of the sphere is the same as the graph of the function . We can compute so that the tangent plane to the graph at (which is the same as the tangent plane to at ) is given by   We can rewrite this as where we use the fact that to simplify things. From this we see that is a normal vector to the tangent plane. But , so this is exactly what we needed to show. See .  A similar argument (with in place of ) works when is on the bottom half of the sphere (i.e. ). When , we have to use a sideways graph of some function like , but other than that, pretty much everything is the same.   The vector from the center of the sphere to the point is a normal vector to the tangent plane to at .    A sphere centered at the origin O, drawn with a dashed equator. A point P sits on the upper right of the sphere. An arrow from O through P continues past the surface, and a small shaded parallelogram at P, perpendicular to the arrow, represents the tangent plane. A right angle marker at P shows that the vector O P is orthogonal to the tangent plane.       "
},
{
  "id": "pp-33",
  "level": "2",
  "url": "worksheet-review-problems-3.html#pp-33",
  "type": "Worksheet Exercise",
  "number": "5.16.28",
  "title": "",
  "body": "  Find the equation of the tangent plane to the sphere at .    Write the sphere as the level surface . The gradient is normal to the level surface: Hence the tangent plane is which simplifies to . (Notice that the normal vector is parallel to the position vector , exactly as we proved for spheres centered at the origin.)   "
},
{
  "id": "pp-40",
  "level": "2",
  "url": "worksheet-review-problems-3.html#pp-40",
  "type": "Worksheet Exercise",
  "number": "5.16.29",
  "title": "",
  "body": "  You measure the magnitude of a force to be , but there could be an error of at most . You measure a mass to be with an error of at most . You are trying to use these two to approximate the magnitude of the acceleration . We have . Use the principle of the differential to find an upper bound on the absolute value of the error when assuming .    Treat as a function of the two measured quantities, . Its differential is At the measured values and (where indeed ), the coefficients are and .  Taking absolute values and using the triangle inequality with the worst-case errors and , So the error in the value is at most about .   "
},
{
  "id": "q2-2",
  "level": "2",
  "url": "worksheet-review-problems-3.html#q2-2",
  "type": "Worksheet Exercise",
  "number": "5.16.30",
  "title": "",
  "body": "  Let , and note that . Use an appropriate partial derivative to approximate .    Only changes, by , so we need . Treating as a constant and using the chain rule,   At the point we have and , so   Therefore The exact value is , so again the approximation is quite good.   "
},
{
  "id": "q1-2",
  "level": "2",
  "url": "worksheet-review-problems-3.html#q1-2",
  "type": "Worksheet Exercise",
  "number": "5.16.31",
  "title": "",
  "body": "  Let and note that . Use an appropriate partial derivative to approximate .    We move from to . Only changes, and it changes by so the partial derivative we need is . Writing ,   At we have and , so   The linear approximation is   As a check, the exact value is , so the approximation is good to about .   "
},
{
  "id": "rs-tf-directional",
  "level": "2",
  "url": "worksheet-review-problems-3.html#rs-tf-directional",
  "type": "Worksheet Exercise",
  "number": "5.16.32",
  "title": "True or False.",
  "body": " True or False   If every directional derivative exists at a point , then must be continuous at .  Justify your answer fully: give a proof if the statement is true, or a counterexample if it is false.    False, and the failure is dramatic. Let For a unit vector with , and when . So every directional derivative exists. Yet along the parabola , which depends on — different parabolas approach different values, so does not exist and is not continuous at the origin. Existence of directional derivatives is a statement about behavior along straight lines only; continuity requires control along every approach.   "
},
{
  "id": "rs-clickable-error",
  "level": "2",
  "url": "worksheet-review-problems-3.html#rs-clickable-error",
  "type": "Worksheet Exercise",
  "number": "5.16.33",
  "title": "Find the Error.",
  "body": " Find the Error   Below is a student's computation of the derivative of at the point in the direction of . Exactly one line contains the error. Click on that line.    Not quite. Check each line against the one before it, and ask which kind of vector the directional-derivative formula needs. The solution below explains the error.       So the directional derivative equals .    The error is in the third line. The formula requires a unit vector. Since , the correct direction is , giving not . Lines 1, 2 and 4 are each correct given the line before them: line 4 faithfully reports the (wrong) number produced by line 3.   "
},
{
  "id": "worksheet-sample-past-exam-3",
  "level": "1",
  "url": "worksheet-sample-past-exam-3.html",
  "type": "Worksheet",
  "number": "5.17",
  "title": "Sample Past Exam 3",
  "body": " Sample Past Exam 3   A sample past exam, with worked solutions. It was a 65-minute, closed-book exam worth 20 points: no aids of their own (formula sheets, notes, phones, tablets, smart watches or similar) were permitted, and students were asked to write their work in a neat and organized format and to fully justify every step. Try the exam under the same conditions before you look at the solutions. The topics it covers, with links to the notes:               3 points   Determine whether exists or not. If it does, find the limit; if it does not, fully justify your answer.    Compare two paths into the origin. Along the -axis, : Along the parabola : The two paths give different limits, , so       3 points   Which graph corresponds to ?   Four surfaces, each drawn around a horizontal y axis with the z axis up and the x axis toward the viewer. Graph A is a hyperboloid of two sheets: two bowls opening away from each other along the y axis, with a gap between them. Graph B is a hyperboloid of one sheet: a single tube along the y axis with a narrow waist at the origin. Graph C is a double cone: two cones along the y axis meeting at their tips at the origin. Graph D is an elliptic paraboloid: one bowl with its vertex at the origin, opening along the positive y axis.     Note: Fully justify your response. Correct answers with incorrect or unclear justifications will not earn points.    Look at the traces of in the three coordinate planes: The first trace is only the origin; each of the other two is a pair of lines through the origin. The traces in the planes are the ellipses , a single point for and growing with . A surface that meets the plane only at the origin, is cut in pairs of lines through the origin by the other two coordinate planes, and has elliptical cross-sections growing linearly along the -axis is a double cone with the -axis as its axis: This is Graph C .      4 points   Consider the function . Find all the directions such that .    By the quotient rule, so , , and . For a unit vector , so . Since is a unit vector, , so and . The two directions are the two unit vectors perpendicular to .      3 points   The volume of a right circular cone is , where is the radius of the base and is the height of the cone. The radius is increasing at a rate of 3 inches per second and the height is decreasing at a rate of 5 inches per second. At what rate is the volume of the cone changing when the radius is 9 inches and the height is 9 inches? (Remember to include the units for your final answer.)    The data are and , at the instant when . The volume depends on through and , so by the chain rule At : The volume is increasing at cubic inches per second.      2 points   Is there a function , with continuous second partial derivatives everywhere, such that Fully justify your answer.     No. If there were such an , its two mixed partial derivatives would be But and all its partial derivatives up to order two are continuous, so by the Mixed Derivative Theorem, , at every point. Since , no such function exists.      2 points   Mark the following statements as True or False . If a statement is true, prove it, and if a statement is false, provide a counterexample.     Assume that we evaluate along the lines ( ). If the result of is independent of , then the limit exists at . (1 point)     False. A counterexample is . Along a line with , the same for every . But along the line , so does not exist.      If exists along any path that goes through , then the function is continuous at the point . (1 point)     False. Take at . Wherever is defined, and , so along every path However, is not defined at , so it is not continuous there: continuity needs the limit to exist and to equal the value of the function at the point.       3 points   Consider the ellipsoid and the point on it.     Find an equation of the tangent plane to the ellipsoid at . (2 points)    First check that is on the surface: . The ellipsoid is the level surface of , and the gradient of is normal to its level surfaces: Any nonzero multiple is also normal, so take . The tangent plane through with normal is Check: satisfies it, since .      Find parametric equations of the line normal to the ellipsoid at . (1 point)    The normal line passes through in the direction of :      "
},
{
  "id": "spe3-q1",
  "level": "2",
  "url": "worksheet-sample-past-exam-3.html#spe3-q1",
  "type": "Worksheet Exercise",
  "number": "5.17.1",
  "title": "3 points.",
  "body": " 3 points   Determine whether exists or not. If it does, find the limit; if it does not, fully justify your answer.    Compare two paths into the origin. Along the -axis, : Along the parabola : The two paths give different limits, , so    "
},
{
  "id": "spe3-q2",
  "level": "2",
  "url": "worksheet-sample-past-exam-3.html#spe3-q2",
  "type": "Worksheet Exercise",
  "number": "5.17.2",
  "title": "3 points.",
  "body": " 3 points   Which graph corresponds to ?   Four surfaces, each drawn around a horizontal y axis with the z axis up and the x axis toward the viewer. Graph A is a hyperboloid of two sheets: two bowls opening away from each other along the y axis, with a gap between them. Graph B is a hyperboloid of one sheet: a single tube along the y axis with a narrow waist at the origin. Graph C is a double cone: two cones along the y axis meeting at their tips at the origin. Graph D is an elliptic paraboloid: one bowl with its vertex at the origin, opening along the positive y axis.     Note: Fully justify your response. Correct answers with incorrect or unclear justifications will not earn points.    Look at the traces of in the three coordinate planes: The first trace is only the origin; each of the other two is a pair of lines through the origin. The traces in the planes are the ellipses , a single point for and growing with . A surface that meets the plane only at the origin, is cut in pairs of lines through the origin by the other two coordinate planes, and has elliptical cross-sections growing linearly along the -axis is a double cone with the -axis as its axis: This is Graph C .   "
},
{
  "id": "spe3-q3",
  "level": "2",
  "url": "worksheet-sample-past-exam-3.html#spe3-q3",
  "type": "Worksheet Exercise",
  "number": "5.17.3",
  "title": "4 points.",
  "body": " 4 points   Consider the function . Find all the directions such that .    By the quotient rule, so , , and . For a unit vector , so . Since is a unit vector, , so and . The two directions are the two unit vectors perpendicular to .   "
},
{
  "id": "spe3-q4",
  "level": "2",
  "url": "worksheet-sample-past-exam-3.html#spe3-q4",
  "type": "Worksheet Exercise",
  "number": "5.17.4",
  "title": "3 points.",
  "body": " 3 points   The volume of a right circular cone is , where is the radius of the base and is the height of the cone. The radius is increasing at a rate of 3 inches per second and the height is decreasing at a rate of 5 inches per second. At what rate is the volume of the cone changing when the radius is 9 inches and the height is 9 inches? (Remember to include the units for your final answer.)    The data are and , at the instant when . The volume depends on through and , so by the chain rule At : The volume is increasing at cubic inches per second.   "
},
{
  "id": "spe3-q5",
  "level": "2",
  "url": "worksheet-sample-past-exam-3.html#spe3-q5",
  "type": "Worksheet Exercise",
  "number": "5.17.5",
  "title": "2 points.",
  "body": " 2 points   Is there a function , with continuous second partial derivatives everywhere, such that Fully justify your answer.     No. If there were such an , its two mixed partial derivatives would be But and all its partial derivatives up to order two are continuous, so by the Mixed Derivative Theorem, , at every point. Since , no such function exists.   "
},
{
  "id": "spe3-q6",
  "level": "2",
  "url": "worksheet-sample-past-exam-3.html#spe3-q6",
  "type": "Worksheet Exercise",
  "number": "5.17.6",
  "title": "2 points.",
  "body": " 2 points   Mark the following statements as True or False . If a statement is true, prove it, and if a statement is false, provide a counterexample.     Assume that we evaluate along the lines ( ). If the result of is independent of , then the limit exists at . (1 point)     False. A counterexample is . Along a line with , the same for every . But along the line , so does not exist.      If exists along any path that goes through , then the function is continuous at the point . (1 point)     False. Take at . Wherever is defined, and , so along every path However, is not defined at , so it is not continuous there: continuity needs the limit to exist and to equal the value of the function at the point.    "
},
{
  "id": "spe3-q7",
  "level": "2",
  "url": "worksheet-sample-past-exam-3.html#spe3-q7",
  "type": "Worksheet Exercise",
  "number": "5.17.7",
  "title": "3 points.",
  "body": " 3 points   Consider the ellipsoid and the point on it.     Find an equation of the tangent plane to the ellipsoid at . (2 points)    First check that is on the surface: . The ellipsoid is the level surface of , and the gradient of is normal to its level surfaces: Any nonzero multiple is also normal, so take . The tangent plane through with normal is Check: satisfies it, since .      Find parametric equations of the line normal to the ellipsoid at . (1 point)    The normal line passes through in the direction of :     "
},
{
  "id": "worksheet-exam-3",
  "level": "1",
  "url": "worksheet-exam-3.html",
  "type": "Worksheet",
  "number": "5.18",
  "title": "Exam 3",
  "body": " Exam 3   Exam 3 of this quarter (Fall 2026), with solutions. These were the instructions on the exam:    You have 65 minutes . The exam has 5 problems and is worth 20 points . Problems 6 and 7 are optional bonus problems , worth 6 additional points in total.  This is a closed-book exam. No aids of your own are permitted: no formula sheets, notes, phones, tablets, smart watches, or similar. Calculators of any kind are not permitted.  Write your work in a neat and organized format and fully justify every step . An answer without supporting work may receive little or no credit.  Give exact answers. Decimal approximations are not required.  If you need more room, use the blank page at the end of the booklet and say so on the page of the problem.  Any violation of academic integrity, such as the use of AI, calculators, etc., may result in receiving an F and being reported to the Office of Student Life.    The solutions below are fuller than what is expected on the exam. The items marked check are sanity checks, not required steps.  The topics it covers, with links to the notes:         (bonus)  (bonus)       6 points   Evaluate each of the following limits, or show that the limit does not exist.      (3 points)    The limit does not exist . Let and approach the origin along two different paths.   Along the -axis ( , ):    Along the line ( ):   The two paths give two different values ( ), so by the two-path test the limit does not exist.       (3 points)    Substituting gives , so we simplify first. The function is defined where , that is, away from the lines and . Factor the numerator and the denominator: at every point of the domain, since there. The function is continuous at , because its denominator is there, so        4 points   Let , where and . Compute .   Your final answer must be fully simplified.     By the chain rule, The four partial derivatives are Therefore Now write everything in terms of and . Since , we have , and    Check:  , so does not depend on at all, which agrees with .      5 points   Find the directional derivative of at the point in the direction of the unit vector .     The direction. The direction is given, and it is already a unit vector: . So no normalization is needed.   The gradient. The partial derivatives are At ,    The directional derivative.        3 points   Identify and sketch the surface corresponding to the following equation:     Rewrite the equation in standard form: One squared term is positive and two are negative, and the right-hand side is . Look at the traces:  : , a hyperbola in the -plane opening along the -axis;  : , a hyperbola in the -plane opening along the -axis;  : . This is empty when , a single point when , and a circle of radius when .    There are no points of the surface with , so the surface comes in two separate pieces. It is a hyperboloid of two sheets whose axis is the -axis, with vertices . Its cross-sections perpendicular to the -axis are circles.   The hyperboloid of two sheets : two bowls opening along the positive and the negative -axis, with vertices .   A hyperboloid of two sheets along the x axis: two bowls opening away from the origin, with vertices (1,0,0) and (minus 1,0,0).   Three-dimensional axes with the x axis pointing toward the viewer and to the right. A blue bowl opens along the positive x axis from its vertex at (1,0,0), and a second blue bowl opens along the negative x axis from its vertex at (minus 1,0,0). Their circular rims face away from the origin, and there is no surface between the two vertices.          2 points   Decide whether the statement below is true or false. Clearly justify your answer.   True or False? There exists a function such that at every point of the plane.  (Assume that and its partial derivatives , , and are defined and continuous at every point of the -plane.)     False. Suppose such a function existed. Then By assumption , , , and are defined and continuous at every point of the plane, so the Mixed Derivative Theorem (Clairaut's Theorem, ) applies at every point and gives This is false (for example, at the origin it says ). The contradiction shows that no such function exists.     Problems 6 and 7 are optional bonus problems. Together they are worth 6 points.     Bonus, 4 points   Consider the two planes and let be their line of intersection.     Use the dot product to show that the two planes are perpendicular. (1 point)    The coefficients of , , give the normal vectors and . Two planes are perpendicular exactly when their normal vectors are perpendicular, and so and the planes are perpendicular.      Use the cross product to find a vector that is parallel to the line . (1 point)    The line lies in both planes, so its direction is perpendicular to both normal vectors. Such a vector is Any non-zero multiple works; we use ( check:  and ).      The point lies on both planes. Find parametric equations of , and an equation of the plane through the origin that is perpendicular to . (2 points)    The line passes through and is parallel to : ( Check:  and for every .)  A plane perpendicular to has the direction vector of as its normal vector, so . Passing through the origin,        Bonus, 2 points   A hyperbola has vertices and , and its asymptotes are the lines . Find the equation of the hyperbola and its foci.    The vertices lie on the -axis and the center is the origin, so the hyperbola opens left and right and has the form with vertices , asymptotes , and foci where . The vertices give , and the asymptotes give , so . The hyperbola is For the foci, , so and the foci are    The hyperbola with its vertices , its foci and its asymptotes .     H(x,y) = x^2\/4 - y^2\/9  cc = sqrt(13)         y=\\tfrac32 x  y=-\\tfrac32 x      2  -2      F_2  F_1                   Answers at a glance    (a) The limit does not exist: it is along and along ; (b) .  .  , with .  : a hyperboloid of two sheets along the -axis, with vertices .  False: but , which contradicts the Mixed Derivative Theorem.  (bonus) (a) ; (b) , parallel to ; (c) , , , and the plane .  (bonus) , with foci .     "
},
{
  "id": "ex3-p1",
  "level": "2",
  "url": "worksheet-exam-3.html#ex3-p1",
  "type": "Worksheet Exercise",
  "number": "5.18.1",
  "title": "6 points.",
  "body": " 6 points   Evaluate each of the following limits, or show that the limit does not exist.      (3 points)    The limit does not exist . Let and approach the origin along two different paths.   Along the -axis ( , ):    Along the line ( ):   The two paths give two different values ( ), so by the two-path test the limit does not exist.       (3 points)    Substituting gives , so we simplify first. The function is defined where , that is, away from the lines and . Factor the numerator and the denominator: at every point of the domain, since there. The function is continuous at , because its denominator is there, so     "
},
{
  "id": "ex3-p2",
  "level": "2",
  "url": "worksheet-exam-3.html#ex3-p2",
  "type": "Worksheet Exercise",
  "number": "5.18.2",
  "title": "4 points.",
  "body": " 4 points   Let , where and . Compute .   Your final answer must be fully simplified.     By the chain rule, The four partial derivatives are Therefore Now write everything in terms of and . Since , we have , and    Check:  , so does not depend on at all, which agrees with .   "
},
{
  "id": "ex3-p3",
  "level": "2",
  "url": "worksheet-exam-3.html#ex3-p3",
  "type": "Worksheet Exercise",
  "number": "5.18.3",
  "title": "5 points.",
  "body": " 5 points   Find the directional derivative of at the point in the direction of the unit vector .     The direction. The direction is given, and it is already a unit vector: . So no normalization is needed.   The gradient. The partial derivatives are At ,    The directional derivative.     "
},
{
  "id": "ex3-p4",
  "level": "2",
  "url": "worksheet-exam-3.html#ex3-p4",
  "type": "Worksheet Exercise",
  "number": "5.18.4",
  "title": "3 points.",
  "body": " 3 points   Identify and sketch the surface corresponding to the following equation:     Rewrite the equation in standard form: One squared term is positive and two are negative, and the right-hand side is . Look at the traces:  : , a hyperbola in the -plane opening along the -axis;  : , a hyperbola in the -plane opening along the -axis;  : . This is empty when , a single point when , and a circle of radius when .    There are no points of the surface with , so the surface comes in two separate pieces. It is a hyperboloid of two sheets whose axis is the -axis, with vertices . Its cross-sections perpendicular to the -axis are circles.   The hyperboloid of two sheets : two bowls opening along the positive and the negative -axis, with vertices .   A hyperboloid of two sheets along the x axis: two bowls opening away from the origin, with vertices (1,0,0) and (minus 1,0,0).   Three-dimensional axes with the x axis pointing toward the viewer and to the right. A blue bowl opens along the positive x axis from its vertex at (1,0,0), and a second blue bowl opens along the negative x axis from its vertex at (minus 1,0,0). Their circular rims face away from the origin, and there is no surface between the two vertices.       "
},
{
  "id": "ex3-p5",
  "level": "2",
  "url": "worksheet-exam-3.html#ex3-p5",
  "type": "Worksheet Exercise",
  "number": "5.18.5",
  "title": "2 points.",
  "body": " 2 points   Decide whether the statement below is true or false. Clearly justify your answer.   True or False? There exists a function such that at every point of the plane.  (Assume that and its partial derivatives , , and are defined and continuous at every point of the -plane.)     False. Suppose such a function existed. Then By assumption , , , and are defined and continuous at every point of the plane, so the Mixed Derivative Theorem (Clairaut's Theorem, ) applies at every point and gives This is false (for example, at the origin it says ). The contradiction shows that no such function exists.   "
},
{
  "id": "ex3-p6",
  "level": "2",
  "url": "worksheet-exam-3.html#ex3-p6",
  "type": "Worksheet Exercise",
  "number": "5.18.6",
  "title": "Bonus, 4 points.",
  "body": " Bonus, 4 points   Consider the two planes and let be their line of intersection.     Use the dot product to show that the two planes are perpendicular. (1 point)    The coefficients of , , give the normal vectors and . Two planes are perpendicular exactly when their normal vectors are perpendicular, and so and the planes are perpendicular.      Use the cross product to find a vector that is parallel to the line . (1 point)    The line lies in both planes, so its direction is perpendicular to both normal vectors. Such a vector is Any non-zero multiple works; we use ( check:  and ).      The point lies on both planes. Find parametric equations of , and an equation of the plane through the origin that is perpendicular to . (2 points)    The line passes through and is parallel to : ( Check:  and for every .)  A plane perpendicular to has the direction vector of as its normal vector, so . Passing through the origin,     "
},
{
  "id": "ex3-p7",
  "level": "2",
  "url": "worksheet-exam-3.html#ex3-p7",
  "type": "Worksheet Exercise",
  "number": "5.18.7",
  "title": "Bonus, 2 points.",
  "body": " Bonus, 2 points   A hyperbola has vertices and , and its asymptotes are the lines . Find the equation of the hyperbola and its foci.    The vertices lie on the -axis and the center is the origin, so the hyperbola opens left and right and has the form with vertices , asymptotes , and foci where . The vertices give , and the asymptotes give , so . The hyperbola is For the foci, , so and the foci are    The hyperbola with its vertices , its foci and its asymptotes .     H(x,y) = x^2\/4 - y^2\/9  cc = sqrt(13)         y=\\tfrac32 x  y=-\\tfrac32 x      2  -2      F_2  F_1                "
},
{
  "id": "worksheet-assignment-10",
  "level": "1",
  "url": "worksheet-assignment-10.html",
  "type": "Worksheet",
  "number": "5.19",
  "title": "Assignment 10",
  "body": " Assignment 10   These problems find absolute extrema on a closed region, classify critical points with the second derivative test, and use Lagrange multipliers to optimize a function subject to a constraint. If you would like to review the material first, see and .     Find the absolute maximum and minimum values of on the region bounded by the - and -axes and the line .    The gradient is , which vanishes only at , a point in the interior of the region. There . Since this is the only critical point on all of and it is a minimum (by the second derivative test), it is a global minimum. We now examine the three boundary segments to look for possible maxima.  On the -axis with , we have , which is maximized at .  On the -axis with , we have , which is maximized at .  Finally, on the line with , we have , which is maximized at .  Altogether, there is an absolute minimum and an absolute maximum .      Find and classify all the critical points of .    The gradient is Since the exponential factors, as well as and , are always positive, we might as well ignore them when finding the zeros. So we are left with , i.e. the only critical point is . The second derivatives of are Hence , so is a saddle point.      Find the maximum and minimum values of the function on the domain .     Critical points in the interior:  so is the only critical point, with .   The boundary: on the circle we have with , so and giving , i.e. , with At the endpoints (where ), and .  Comparing all the values, the maximum value of is , attained at and , and the minimum value is , attained at . See .   The disk , the interior minimum at , and the boundary maxima at .     circ(t) = (11*cos(t), 11*sin(t))         (1,0),\\ f=-7    \\left(-2,\\sqrt{117}\\right),\\ f=362    \\left(-2,-\\sqrt{117}\\right),\\ f=362                    The business manager for Acme Corporation plots a grid on a map of the region Acme serves and determines that the company's three most important customers are located at points , , and , where units are in miles. At what point should a warehouse be located in order to minimize the sum of the squares of the distances (NOT the square of the sum) from to , , and ?    The sum of the squares of the distances is Setting the partial derivatives equal to zero, so is the only critical point. The second derivatives are , , , so . Since and , the point is a local minimum.  Also, if we complete the squares we can see that this point is where the absolute minimum happens: where the first two terms are non-negative and vanish exactly at . See .   The three customers , , , and the warehouse location that minimizes the sum of the squares of the distances.               A(1,5)    B(0,0)    C(8,0)    W\\!\\left(3,\\frac53\\right)                    Find all local maxima, minima and saddle points for .    The first partials are Setting forces or .   If : gives , so the critical points are and .    If : gives , so the critical points are and .     The second partials are , , and , so the discriminant is Applying the second derivative test:    : , so both are saddle points .     : and , so this is a local minimum .     : and , so this is a local maximum .        Maximizing a Cobb-Douglas utility   A consumer has $600 to spend on two commodities, the first of which costs $20 per unit and the second $30 per unit. Suppose that the utility derived by the consumer from units of the first commodity and units of the second commodity is given by the Cobb-Douglas utility function How many units of each commodity should the consumer buy to maximize utility?    The budget constraint is , so we take with and , and maximize , whose partial derivatives are   The Lagrange condition gives the system Dividing the first equation by the second eliminates :   Substituting into the budget constraint, so and . The consumer should buy units of the first commodity and units of the second.      You have 24 square inches of cardboard and want to build a box in the shape of a rectangular prism. Find the dimensions of the box, if you would like it to have the largest possible volume. See .   A rectangular prism with dimensions , , and .    A rectangular box drawn in perspective, with the width labelled x on the front left edge, the depth labelled y along the top front edge, and the height labelled z on the left face.        The surface area of the box is so the constraint is , and the function to be maximized is . We compute The Lagrange system is Multiplying the equations by , , and respectively gives Equating the first two, , which simplifies to , i.e. . Equating the last two, , which simplifies to , i.e. .  So , and substituting into the constraint gives , or . Hence and these dimensions (a cube) will maximize the volume.      Use the method of Lagrange Multipliers to find the maximum and minimum values of subject to the constraint .    With , we have The system is Substituting into the constraint, For : , . For : , . Evaluating , See .   The constraint circle and the level lines of , which are tangent to the circle at the extrema and .     circ(t) = (2*cos(t), 2*sin(t))          \\left(\\sqrt2,-\\sqrt2\\right)    \\left(-\\sqrt2,\\sqrt2\\right)    f=4    f=-4                   Given .   Find the maximum and minimum values of on the circle , first using Lagrange multipliers, then again by parametrizing the circle.    Find the maximum and minimum values of over the disk .           Lagrange multipliers. With , the system reads Hence , and substituting into the constraint, , so and . Evaluating at these two points, and noting that on the circle, So the maximum on the circle is at and the minimum is at .   By parametrizing. On the circle, , , so Since ranges over , this ranges over , agreeing with the Lagrange computation.    Over the disk we must also check the interior. Setting gives the critical point , which does lie inside the disk since . There . (It is a local maximum: , , , so .)  Comparing with the boundary values from part A, the maximum over the disk is at , and the minimum is at . See .      The disk . The maximum of occurs at the interior critical point , and the minimum at the boundary point .     circ(t) = (3*cos(t), 3*sin(t))        (2,-2),\\ f=8    f=-9-\\frac{24}{\\sqrt2}                   You are in charge of erecting a radio telescope on a newly discovered planet. To minimize interference, you want to place it where the magnetic field of the planet is weakest. The planet is spherical, with a radius of 6 units. Based on a coordinate system whose origin is at the center of the planet, the strength of the magnetic field is given by Where should you locate the radio telescope?    We must minimize subject to the constraint that we stay on the surface of the planet, . The Lagrange system is The second equation factors as , so either or .   Case . The first and third equations become and . Substituting, , so and . The constraint then gives , i.e. . At these points    Case . From the third equation (with ; if then and the first equation gives , which is impossible). Substituting into the first, , i.e. . Combined with this gives so (giving , with ) or (giving , with or ).  Comparing all the candidate values , the magnetic field is weakest where . So the radio telescope should be located at     "
},
{
  "id": "ex-extrema-triangle",
  "level": "2",
  "url": "worksheet-assignment-10.html#ex-extrema-triangle",
  "type": "Worksheet Exercise",
  "number": "5.19.1",
  "title": "",
  "body": "  Find the absolute maximum and minimum values of on the region bounded by the - and -axes and the line .    The gradient is , which vanishes only at , a point in the interior of the region. There . Since this is the only critical point on all of and it is a minimum (by the second derivative test), it is a global minimum. We now examine the three boundary segments to look for possible maxima.  On the -axis with , we have , which is maximized at .  On the -axis with , we have , which is maximized at .  Finally, on the line with , we have , which is maximized at .  Altogether, there is an absolute minimum and an absolute maximum .   "
},
{
  "id": "rm2-ex-2",
  "level": "2",
  "url": "worksheet-assignment-10.html#rm2-ex-2",
  "type": "Worksheet Exercise",
  "number": "5.19.2",
  "title": "",
  "body": "  Find and classify all the critical points of .    The gradient is Since the exponential factors, as well as and , are always positive, we might as well ignore them when finding the zeros. So we are left with , i.e. the only critical point is . The second derivatives of are Hence , so is a saddle point.   "
},
{
  "id": "rw21-7",
  "level": "2",
  "url": "worksheet-assignment-10.html#rw21-7",
  "type": "Worksheet Exercise",
  "number": "5.19.3",
  "title": "",
  "body": "  Find the maximum and minimum values of the function on the domain .     Critical points in the interior:  so is the only critical point, with .   The boundary: on the circle we have with , so and giving , i.e. , with At the endpoints (where ), and .  Comparing all the values, the maximum value of is , attained at and , and the minimum value is , attained at . See .   The disk , the interior minimum at , and the boundary maxima at .     circ(t) = (11*cos(t), 11*sin(t))         (1,0),\\ f=-7    \\left(-2,\\sqrt{117}\\right),\\ f=362    \\left(-2,-\\sqrt{117}\\right),\\ f=362                 "
},
{
  "id": "rw23-4",
  "level": "2",
  "url": "worksheet-assignment-10.html#rw23-4",
  "type": "Worksheet Exercise",
  "number": "5.19.4",
  "title": "",
  "body": "  The business manager for Acme Corporation plots a grid on a map of the region Acme serves and determines that the company's three most important customers are located at points , , and , where units are in miles. At what point should a warehouse be located in order to minimize the sum of the squares of the distances (NOT the square of the sum) from to , , and ?    The sum of the squares of the distances is Setting the partial derivatives equal to zero, so is the only critical point. The second derivatives are , , , so . Since and , the point is a local minimum.  Also, if we complete the squares we can see that this point is where the absolute minimum happens: where the first two terms are non-negative and vanish exactly at . See .   The three customers , , , and the warehouse location that minimizes the sum of the squares of the distances.               A(1,5)    B(0,0)    C(8,0)    W\\!\\left(3,\\frac53\\right)                 "
},
{
  "id": "pp-35",
  "level": "2",
  "url": "worksheet-assignment-10.html#pp-35",
  "type": "Worksheet Exercise",
  "number": "5.19.5",
  "title": "",
  "body": "  Find all local maxima, minima and saddle points for .    The first partials are Setting forces or .   If : gives , so the critical points are and .    If : gives , so the critical points are and .     The second partials are , , and , so the discriminant is Applying the second derivative test:    : , so both are saddle points .     : and , so this is a local minimum .     : and , so this is a local maximum .      "
},
{
  "id": "exer-cobb-douglas",
  "level": "2",
  "url": "worksheet-assignment-10.html#exer-cobb-douglas",
  "type": "Worksheet Exercise",
  "number": "5.19.6",
  "title": "Maximizing a Cobb-Douglas utility.",
  "body": " Maximizing a Cobb-Douglas utility   A consumer has $600 to spend on two commodities, the first of which costs $20 per unit and the second $30 per unit. Suppose that the utility derived by the consumer from units of the first commodity and units of the second commodity is given by the Cobb-Douglas utility function How many units of each commodity should the consumer buy to maximize utility?    The budget constraint is , so we take with and , and maximize , whose partial derivatives are   The Lagrange condition gives the system Dividing the first equation by the second eliminates :   Substituting into the budget constraint, so and . The consumer should buy units of the first commodity and units of the second.   "
},
{
  "id": "rf-7",
  "level": "2",
  "url": "worksheet-assignment-10.html#rf-7",
  "type": "Worksheet Exercise",
  "number": "5.19.7",
  "title": "",
  "body": "  You have 24 square inches of cardboard and want to build a box in the shape of a rectangular prism. Find the dimensions of the box, if you would like it to have the largest possible volume. See .   A rectangular prism with dimensions , , and .    A rectangular box drawn in perspective, with the width labelled x on the front left edge, the depth labelled y along the top front edge, and the height labelled z on the left face.        The surface area of the box is so the constraint is , and the function to be maximized is . We compute The Lagrange system is Multiplying the equations by , , and respectively gives Equating the first two, , which simplifies to , i.e. . Equating the last two, , which simplifies to , i.e. .  So , and substituting into the constraint gives , or . Hence and these dimensions (a cube) will maximize the volume.   "
},
{
  "id": "rs19-10",
  "level": "2",
  "url": "worksheet-assignment-10.html#rs19-10",
  "type": "Worksheet Exercise",
  "number": "5.19.8",
  "title": "",
  "body": "  Use the method of Lagrange Multipliers to find the maximum and minimum values of subject to the constraint .    With , we have The system is Substituting into the constraint, For : , . For : , . Evaluating , See .   The constraint circle and the level lines of , which are tangent to the circle at the extrema and .     circ(t) = (2*cos(t), 2*sin(t))          \\left(\\sqrt2,-\\sqrt2\\right)    \\left(-\\sqrt2,\\sqrt2\\right)    f=4    f=-4                "
},
{
  "id": "pp-37",
  "level": "2",
  "url": "worksheet-assignment-10.html#pp-37",
  "type": "Worksheet Exercise",
  "number": "5.19.9",
  "title": "",
  "body": "  Given .   Find the maximum and minimum values of on the circle , first using Lagrange multipliers, then again by parametrizing the circle.    Find the maximum and minimum values of over the disk .           Lagrange multipliers. With , the system reads Hence , and substituting into the constraint, , so and . Evaluating at these two points, and noting that on the circle, So the maximum on the circle is at and the minimum is at .   By parametrizing. On the circle, , , so Since ranges over , this ranges over , agreeing with the Lagrange computation.    Over the disk we must also check the interior. Setting gives the critical point , which does lie inside the disk since . There . (It is a local maximum: , , , so .)  Comparing with the boundary values from part A, the maximum over the disk is at , and the minimum is at . See .      The disk . The maximum of occurs at the interior critical point , and the minimum at the boundary point .     circ(t) = (3*cos(t), 3*sin(t))        (2,-2),\\ f=8    f=-9-\\frac{24}{\\sqrt2}                "
},
{
  "id": "pp-39",
  "level": "2",
  "url": "worksheet-assignment-10.html#pp-39",
  "type": "Worksheet Exercise",
  "number": "5.19.10",
  "title": "",
  "body": "  You are in charge of erecting a radio telescope on a newly discovered planet. To minimize interference, you want to place it where the magnetic field of the planet is weakest. The planet is spherical, with a radius of 6 units. Based on a coordinate system whose origin is at the center of the planet, the strength of the magnetic field is given by Where should you locate the radio telescope?    We must minimize subject to the constraint that we stay on the surface of the planet, . The Lagrange system is The second equation factors as , so either or .   Case . The first and third equations become and . Substituting, , so and . The constraint then gives , i.e. . At these points    Case . From the third equation (with ; if then and the first equation gives , which is impossible). Substituting into the first, , i.e. . Combined with this gives so (giving , with ) or (giving , with or ).  Comparing all the candidate values , the magnetic field is weakest where . So the radio telescope should be located at    "
},
{
  "id": "worksheet-review-problems-4",
  "level": "1",
  "url": "worksheet-review-problems-4.html",
  "type": "Worksheet",
  "number": "5.20",
  "title": "Review Problems #4",
  "body": " Review Problems #4   These are the problems on extreme values and Lagrange multipliers that were not assigned in Assignment 10, collected here for review. They are not assigned, but they are fair game on an exam. If you would like to review the material first, see and .    True or False   If has two local maxima, then it must have a local minimum too.  Justify your answer fully: give a proof if the statement is true, or a counterexample if it is false.    This is true for single-variable functions but no longer holds in two dimensions. For example, the function , shown in , has two local maxima at with a saddle point at the origin lying between them, and no local minimum.   The graph of : two local maxima with a saddle point between them, and no local minimum.    A three dimensional surface with two rounded peaks of equal height, one on the left and one on the right, separated by a saddle shaped dip in the middle. Away from the peaks the surface falls off in every direction, so there is no lowest point.          Let . Find all the critical points and classify them as local maxima, local minima, and saddle points.    The first and second partial derivatives are Setting gives and gives , so the only critical point is . The Hessian is so is a saddle point since the Hessian is negative.      Find the absolute maximum and absolute minimum of in the closed triangular region with vertices given by , , and .     Critical points:  so the only critical point is . Note that this point is NOT in the closed region , so we only need to check the boundary.   The boundary: we check the three sides of the triangle.    : , . Here , with maximum at and minimum at .     : , . Here , with maximum at and minimum at .     : , . Here and gives , , with . The endpoints of give the previously found values and .     Comparing all the values, the absolute maximum of is , attained at , and the absolute minimum is , attained at . See .   The triangular region with vertices , , and . The critical point lies outside ; the absolute maximum occurs at and the absolute minimum at .            (0,0),\\ f=2    (1,0),\\ f=0    (1,2)\\notin R    R                    The porosity of the soil beneath an elliptical section of a field, , is given by Find the location(s) in this section of the field where water will drain the fastest and slowest, i.e. the locations where porosity is an absolute maximum or absolute minimum.    The region is closed and bounded and is a polynomial, hence continuous, so by the Extreme Value Theorem absolute extrema exist. We check the interior and the boundary.   Interior critical points:  The point satisfies , so it lies inside the region, and    The boundary: on we have with , so a function of the single variable . Setting its derivative to zero, with . At the endpoints of the interval,   Comparing all the values , the porosity is an absolute maximum of at — where water drains the fastest — and an absolute minimum of at — where water drains the slowest. See .   The elliptical section . The porosity is largest at the boundary point and smallest at the interior critical point .     ell(t) = (5*cos(t), 2.5*sin(t))          (-5,0),\\ f=115    \\left(\\frac94,0\\right),\\ f=\\frac{79}{8}    f=19                  Tangent Planes Parallel to a Given Plane   Find the points on the surface at which the tangent plane is parallel to the plane .    Multiplying by , the given plane is , with normal vector . The tangent plane to the ellipsoid is parallel to this plane exactly at the points of the ellipsoid that are closest to and farthest from it, so we minimize and maximize the distance to the plane subject to the constraint of lying on the ellipsoid.   A schematic cross-section. The tangent plane to the ellipsoid is parallel to the given plane exactly at the closest point and the farthest point , where is parallel to the plane's normal .     S1 = (sqrt(2), sqrt(2)\/2)  S2 = (-sqrt(2), -sqrt(2)\/2)  P = (2.5, 1)      g(x,y,z)=0       x+5y+2z=3         \\nabla g    S_1        \\nabla g    S_2           \\mathbf{n}=\\langle 1,5,2\\rangle    P(3,0,0)                     Choose a point on the plane, say . For a point on the ellipsoid, the distance from to the plane is Since is constant, it suffices to optimize the numerator subject to the constraint   The Lagrange condition gives so   Substituting into the constraint , so that   Therefore and the two points are The positive signs give , the point closest to the plane, and the negative signs give , the farthest. At both points the tangent plane is parallel to the plane .     A product on a circle   Find the maximum and minimum values of the function subject to the constraint .    Write the constraint as so that and , while and . The Lagrange condition gives   Solving each equation for , Substituting into the constraint gives , so Hence there are four extrema: , , , .  Evaluating at the four candidates:                          The maximum value is , attained at and ; the minimum value is , attained at and .   Geometric interpretation. A rectangle with corners inscribed in the circle has area exactly . As the corner moves along the circle, we obtain rectangles of different areas.   Some of the possible rectangles inscribed in the circle . Each has corners for a point on the circle, and therefore area .     r = sqrt(8)  A = (r*cos(pi\/9), r*sin(pi\/9))  B = (r*cos(11*pi\/36), r*sin(11*pi\/36))  C = (r*cos(7*pi\/18), r*sin(7*pi\/18))       x^2+y^2=8         (x,y)                   The values of that maximize are exactly the values that maximize the area of the inscribed rectangle.   The optimal solution: the inscribed rectangle with corners , whose area is the largest possible.          x^2+y^2=8       \\text{Area} = 4xy      (2,2)    (-2,2)    (-2,-2)    (2,-2)                         Consider and . We assume .   Why do we need here?    Find the extreme values of subject to the above constraints.          Else a minimum and maximum would not exist, since we could just pick very large and would also have a very large magnitude, resulting in a very large or very negative value of .    The constraint describes the portion of the parabola in the third and fourth quadrant. This shape is closed and bounded so we are guaranteed the existence of global maxima and minima. The two boundary points, which occur at , need to be handled separately; this part is not very hard, since we immediately see that has value on them.  Now we proceed to find the critical points of on the parabola . The system of equations we need to solve is obtained from and . It is Combining the first two equations we see that , and using the third, , so and . Computing the value of at these points, we see that the global maximum of is at with a value of , while the global minimum with value is at . See .      The constraint curve with , and the level curves and of . The extrema occur at and , where the level curves are tangent to the parabola.     par(t) = (t, t^2 - 12)  hypp(t) = (t, 16\/t)  hypm(t) = (t, -16\/t)          y=x^2-12    (-2,-8)    (2,-8)    xy=16    xy=-16                   Find the point(s) on the surface closest to the origin.    The distance of a point from the origin is , so it suffices to minimize with the constraint . The Lagrange system is Multiplying the first equation by and using , and similarly and , hence .  Substituting into the constraint, Since , we know that , , and are either all positive or two are negative and the third one is positive. Hence, the closest points are       Find the point closest to the origin on the plane .    The distance from the origin is , so it suffices to minimize the function subject to the constraint . We compute   The Lagrange system is Substituting into the equation of the plane, Hence the closest point is   (Only one critical point arises, and the distance certainly has a minimum on the plane but no maximum, so this point must be the minimizer.)      Find the minimum value of along the part of the plane in the first octant ( ). The solution found by Lagrange multipliers gives the minimum. Use common sense for the maximum value.    Let and . Then and gives Hence , , and (taking the positive root, since ). From the constraint, , which is positive, so the point is in the first octant.  The minimum value is therefore   For the maximum, note that the region is a triangle with vertices , , and . Since the largest power dominates, the largest value should occur at the vertex where all the weight is on . Checking the three vertices, so the maximum value is , attained at .      Classify the Critical Points   The function has four critical points. Drag each one into the correct category.      Local minimum     Local maximum      Saddle point     From and we get and , giving four critical points. Since , and , So at and , while at and — both saddles. Among the two with , the sign of decides: gives a local minimum, and gives a local maximum.    "
},
{
  "id": "rm2-ex-1",
  "level": "2",
  "url": "worksheet-review-problems-4.html#rm2-ex-1",
  "type": "Worksheet Exercise",
  "number": "5.20.1",
  "title": "True or False.",
  "body": " True or False   If has two local maxima, then it must have a local minimum too.  Justify your answer fully: give a proof if the statement is true, or a counterexample if it is false.    This is true for single-variable functions but no longer holds in two dimensions. For example, the function , shown in , has two local maxima at with a saddle point at the origin lying between them, and no local minimum.   The graph of : two local maxima with a saddle point between them, and no local minimum.    A three dimensional surface with two rounded peaks of equal height, one on the left and one on the right, separated by a saddle shaped dip in the middle. Away from the peaks the surface falls off in every direction, so there is no lowest point.       "
},
{
  "id": "rs19-8",
  "level": "2",
  "url": "worksheet-review-problems-4.html#rs19-8",
  "type": "Worksheet Exercise",
  "number": "5.20.2",
  "title": "",
  "body": "  Let . Find all the critical points and classify them as local maxima, local minima, and saddle points.    The first and second partial derivatives are Setting gives and gives , so the only critical point is . The Hessian is so is a saddle point since the Hessian is negative.   "
},
{
  "id": "rw21-9",
  "level": "2",
  "url": "worksheet-review-problems-4.html#rw21-9",
  "type": "Worksheet Exercise",
  "number": "5.20.3",
  "title": "",
  "body": "  Find the absolute maximum and absolute minimum of in the closed triangular region with vertices given by , , and .     Critical points:  so the only critical point is . Note that this point is NOT in the closed region , so we only need to check the boundary.   The boundary: we check the three sides of the triangle.    : , . Here , with maximum at and minimum at .     : , . Here , with maximum at and minimum at .     : , . Here and gives , , with . The endpoints of give the previously found values and .     Comparing all the values, the absolute maximum of is , attained at , and the absolute minimum is , attained at . See .   The triangular region with vertices , , and . The critical point lies outside ; the absolute maximum occurs at and the absolute minimum at .            (0,0),\\ f=2    (1,0),\\ f=0    (1,2)\\notin R    R                 "
},
{
  "id": "rw17-7",
  "level": "2",
  "url": "worksheet-review-problems-4.html#rw17-7",
  "type": "Worksheet Exercise",
  "number": "5.20.4",
  "title": "",
  "body": "  The porosity of the soil beneath an elliptical section of a field, , is given by Find the location(s) in this section of the field where water will drain the fastest and slowest, i.e. the locations where porosity is an absolute maximum or absolute minimum.    The region is closed and bounded and is a polynomial, hence continuous, so by the Extreme Value Theorem absolute extrema exist. We check the interior and the boundary.   Interior critical points:  The point satisfies , so it lies inside the region, and    The boundary: on we have with , so a function of the single variable . Setting its derivative to zero, with . At the endpoints of the interval,   Comparing all the values , the porosity is an absolute maximum of at — where water drains the fastest — and an absolute minimum of at — where water drains the slowest. See .   The elliptical section . The porosity is largest at the boundary point and smallest at the interior critical point .     ell(t) = (5*cos(t), 2.5*sin(t))          (-5,0),\\ f=115    \\left(\\frac94,0\\right),\\ f=\\frac{79}{8}    f=19                "
},
{
  "id": "exer-parallel-tangent-plane",
  "level": "2",
  "url": "worksheet-review-problems-4.html#exer-parallel-tangent-plane",
  "type": "Worksheet Exercise",
  "number": "5.20.5",
  "title": "Tangent Planes Parallel to a Given Plane.",
  "body": " Tangent Planes Parallel to a Given Plane   Find the points on the surface at which the tangent plane is parallel to the plane .    Multiplying by , the given plane is , with normal vector . The tangent plane to the ellipsoid is parallel to this plane exactly at the points of the ellipsoid that are closest to and farthest from it, so we minimize and maximize the distance to the plane subject to the constraint of lying on the ellipsoid.   A schematic cross-section. The tangent plane to the ellipsoid is parallel to the given plane exactly at the closest point and the farthest point , where is parallel to the plane's normal .     S1 = (sqrt(2), sqrt(2)\/2)  S2 = (-sqrt(2), -sqrt(2)\/2)  P = (2.5, 1)      g(x,y,z)=0       x+5y+2z=3         \\nabla g    S_1        \\nabla g    S_2           \\mathbf{n}=\\langle 1,5,2\\rangle    P(3,0,0)                     Choose a point on the plane, say . For a point on the ellipsoid, the distance from to the plane is Since is constant, it suffices to optimize the numerator subject to the constraint   The Lagrange condition gives so   Substituting into the constraint , so that   Therefore and the two points are The positive signs give , the point closest to the plane, and the negative signs give , the farthest. At both points the tangent plane is parallel to the plane .   "
},
{
  "id": "exer-xy-on-circle",
  "level": "2",
  "url": "worksheet-review-problems-4.html#exer-xy-on-circle",
  "type": "Worksheet Exercise",
  "number": "5.20.6",
  "title": "A product on a circle.",
  "body": " A product on a circle   Find the maximum and minimum values of the function subject to the constraint .    Write the constraint as so that and , while and . The Lagrange condition gives   Solving each equation for , Substituting into the constraint gives , so Hence there are four extrema: , , , .  Evaluating at the four candidates:                          The maximum value is , attained at and ; the minimum value is , attained at and .   Geometric interpretation. A rectangle with corners inscribed in the circle has area exactly . As the corner moves along the circle, we obtain rectangles of different areas.   Some of the possible rectangles inscribed in the circle . Each has corners for a point on the circle, and therefore area .     r = sqrt(8)  A = (r*cos(pi\/9), r*sin(pi\/9))  B = (r*cos(11*pi\/36), r*sin(11*pi\/36))  C = (r*cos(7*pi\/18), r*sin(7*pi\/18))       x^2+y^2=8         (x,y)                   The values of that maximize are exactly the values that maximize the area of the inscribed rectangle.   The optimal solution: the inscribed rectangle with corners , whose area is the largest possible.          x^2+y^2=8       \\text{Area} = 4xy      (2,2)    (-2,2)    (-2,-2)    (2,-2)                      "
},
{
  "id": "rm2-lm-1",
  "level": "2",
  "url": "worksheet-review-problems-4.html#rm2-lm-1",
  "type": "Worksheet Exercise",
  "number": "5.20.7",
  "title": "",
  "body": "  Consider and . We assume .   Why do we need here?    Find the extreme values of subject to the above constraints.          Else a minimum and maximum would not exist, since we could just pick very large and would also have a very large magnitude, resulting in a very large or very negative value of .    The constraint describes the portion of the parabola in the third and fourth quadrant. This shape is closed and bounded so we are guaranteed the existence of global maxima and minima. The two boundary points, which occur at , need to be handled separately; this part is not very hard, since we immediately see that has value on them.  Now we proceed to find the critical points of on the parabola . The system of equations we need to solve is obtained from and . It is Combining the first two equations we see that , and using the third, , so and . Computing the value of at these points, we see that the global maximum of is at with a value of , while the global minimum with value is at . See .      The constraint curve with , and the level curves and of . The extrema occur at and , where the level curves are tangent to the parabola.     par(t) = (t, t^2 - 12)  hypp(t) = (t, 16\/t)  hypm(t) = (t, -16\/t)          y=x^2-12    (-2,-8)    (2,-8)    xy=16    xy=-16                "
},
{
  "id": "rw23-5",
  "level": "2",
  "url": "worksheet-review-problems-4.html#rw23-5",
  "type": "Worksheet Exercise",
  "number": "5.20.8",
  "title": "",
  "body": "  Find the point(s) on the surface closest to the origin.    The distance of a point from the origin is , so it suffices to minimize with the constraint . The Lagrange system is Multiplying the first equation by and using , and similarly and , hence .  Substituting into the constraint, Since , we know that , , and are either all positive or two are negative and the third one is positive. Hence, the closest points are    "
},
{
  "id": "rw22-5",
  "level": "2",
  "url": "worksheet-review-problems-4.html#rw22-5",
  "type": "Worksheet Exercise",
  "number": "5.20.9",
  "title": "",
  "body": "  Find the point closest to the origin on the plane .    The distance from the origin is , so it suffices to minimize the function subject to the constraint . We compute   The Lagrange system is Substituting into the equation of the plane, Hence the closest point is   (Only one critical point arises, and the distance certainly has a minimum on the plane but no maximum, so this point must be the minimizer.)   "
},
{
  "id": "pp-38",
  "level": "2",
  "url": "worksheet-review-problems-4.html#pp-38",
  "type": "Worksheet Exercise",
  "number": "5.20.10",
  "title": "",
  "body": "  Find the minimum value of along the part of the plane in the first octant ( ). The solution found by Lagrange multipliers gives the minimum. Use common sense for the maximum value.    Let and . Then and gives Hence , , and (taking the positive root, since ). From the constraint, , which is positive, so the point is in the first octant.  The minimum value is therefore   For the maximum, note that the region is a triangle with vertices , , and . Since the largest power dominates, the largest value should occur at the vertex where all the weight is on . Checking the three vertices, so the maximum value is , attained at .   "
},
{
  "id": "rs-cardsort-critical",
  "level": "2",
  "url": "worksheet-review-problems-4.html#rs-cardsort-critical",
  "type": "Worksheet Exercise",
  "number": "5.20.11",
  "title": "Classify the Critical Points.",
  "body": " Classify the Critical Points   The function has four critical points. Drag each one into the correct category.      Local minimum     Local maximum      Saddle point     From and we get and , giving four critical points. Since , and , So at and , while at and — both saddles. Among the two with , the sign of decides: gives a local minimum, and gives a local maximum.   "
},
{
  "id": "sec-exercises-final-review-session",
  "level": "1",
  "url": "sec-exercises-final-review-session.html",
  "type": "Section",
  "number": "5.21",
  "title": "Final Exam Review",
  "body": " Final Exam Review  The slides of the final exam review: twelve problems, each followed by its solution. The first slide is a menu of the twelve problems by topic. Choose a problem there; Menu , at the top, comes back to the list from anywhere.  In the frame below the slides open as one scrolling page. Full screen , at the top of the frame, turns them into a presentation, where Next (or the right arrow key) moves on one step or one slide at a time. Save as PDF saves the whole presentation, one slide to a page with every solution shown in full: choose Save as PDF as the destination in the print window that opens. You can also open the slides full size in a new tab .   "
}
]

var ptx_lunr_idx = lunr(function () {
  this.ref('id')
  this.field('title')
  this.field('body')
  this.metadataWhitelist = ['position']

  ptx_lunr_docs.forEach(function (doc) {
    this.add(doc)
  }, this)
})
