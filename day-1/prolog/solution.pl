%% Copyright 2026 Ryan Y.
%%
%% Licensed under the Apache License, Version 2.0 (the "License");
%% you may not use this file except in compliance with the License.
%% You may obtain a copy of the License at
%%
%%     http://www.apache.org/licenses/LICENSE-2.0
%%
%% Unless required by applicable law or agreed to in writing, software
%% distributed under the License is distributed on an "AS IS" BASIS,
%% WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
%% See the License for the specific language governing permissions and
%% limitations under the License.
%%
ids([57, 57, 55, 57, 76, 78, 57, 45, 43, 78, 43, 76, 43, 78, 57, 45, 57, 76, 43, 43, 76]).

% cannot claim credit for this, this was from here:
%
% https://stackoverflow.com/questions/51968349/prolog-count-frequencies
%
freqs([], []).
freqs(In, Out) :-
    freqs(In, [], Out).

freqs([], Out, Out).
freqs([X|Xs], Table, Out) :-
    (
        select((X, N), Table, Others) ->
        M is N + 1,
        freqs(Xs, [(X,M) | Others], Out)
    ;   freqs(Xs, [(X,1) | Table], Out)
    ).

% ...but I can claim credit for these.
most(Ids, A, B, C) :-
    freqs(Ids, Frequencies),
    sort(2, @>=, Frequencies, [(A,_)|[(B,_)|[(C,_)|_]]]).

least(Ids, A, B, C) :-
    freqs(Ids, Frequencies),
    sort(2, @=<, Frequencies, [(A,_)|[(B,_)|[(C,_)|_]]]).

most_factor(Ids, X) :-
    most(Ids, A, B, C),
    X is A * B * C.

least_factor(Ids, X) :-
    least(Ids, A, B, C),
    X is A * B * C.
