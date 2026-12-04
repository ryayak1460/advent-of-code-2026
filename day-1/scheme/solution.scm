;; Copyright 2026 Ryan Y.
;;
;; Licensed under the Apache License, Version 2.0 (the "License");
;; you may not use this file except in compliance with the License.
;; You may obtain a copy of the License at
;;
;;     http://www.apache.org/licenses/LICENSE-2.0
;;
;; Unless required by applicable law or agreed to in writing, software
;; distributed under the License is distributed on an "AS IS" BASIS,
;; WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
;; See the License for the specific language governing permissions and
;; limitations under the License.
(use-modules (srfi srfi-1))
(use-modules (srfi srfi-64))
(use-modules (ice-9 textual-ports))

(define port (open "puzzle-input.txt" O_RDONLY))
(define puzzle-input (map string->number (filter (lambda (s) (not (string-null? s))) (string-split (get-string-all port) #\newline))))
(close-port port)

; Day 1
(test-begin "day-1")
(define ids '(57 57 55 57 76 78 57 45 43 78 43 76 43 78 57 45 57 76 43 43 76))

(define (get-most-answer puzzle-input)
  (get-answer (get-frequencies puzzle-input) >))

(define (get-least-answer puzzle-input)
  (get-answer (get-frequencies puzzle-input) <))

(define (get-answer frequencies comparator)
  (apply * (map car (take (sort frequencies (lambda (a b) (comparator (cdr a) (cdr b)))) 3))))

(define (get-frequencies puzzle-input)
  (fold (lambda (id frequencies)
	  (let ((len (if (assoc id frequencies) (assoc-ref frequencies id) 0)))
		  (assoc-set! frequencies id (+ 1 len)))) '() puzzle-input))

(test-eqv 186276 (get-most-answer ids))
(display (get-most-answer puzzle-input)) ; 289762200
(newline)

(test-eqv 193050 (get-least-answer ids))
(display (get-least-answer puzzle-input)) ; 67156852
(newline)

(test-end "day-1")
