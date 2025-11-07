const interns =[
          {name:"Chidiebere Uchenna", scores: [85, 90, 88, 92, 95]},
          {name:"Miracle Offodile", scores: [78, 82, 80, 79, 85]},
          {name:"Chidera Ukenta", scores: [95, 98, 91, 93, 97]},
          {name:"Chinaza Okorie", scores: [65, 70, 72, 68, 75]},
          {name:"Oluwatoyin Solanke", scores: [88, 85, 90, 89, 87]}
     ];

     function calculateAverage(scores) {
              if (scores.length === 0) return 0;
                  const sum = scores.reduce((total, score) => total + score, 0);
                      return sum / scores.length;
                      }

                      console.log("=== GRADEBOOK RESULTS ===");
                      console.log("Intern Average Scores:");
                      console.log("------------------------");

                      interns.forEach(intern => {
                          const average = calculateAverage(intern.scores);
                              console.log(`Intern: ${intern.name} - Average Score: ${average.toFixed(1)}`);
                              });

                              console.log("------------------------");
                              console.log("Total Interns: " + interns.length); 
     
