Turn workout sets into a session trend
======================================

This example reads a CSV of completed work sets and returns one estimated
one-rep max per exercise and session date, in kilograms. The result is JSON
that you can import into a notebook or chart.

Prepare the input
-----------------

Export the sets from your workout log, then map the headers to the sample
format. Use ``YYYY-MM-DD`` for ``date``, ``kg`` or ``lb`` for ``unit``,
and ``work`` or ``warmup`` for ``set_type``. Dates are grouped by date and
exercise name, so two workouts on the same date count as one session.
Save the sample as ``sets.csv``.

.. literalinclude:: examples/sets.csv
   :language: text

Run the example
---------------

In a new directory with Node.js 22.12 or later, save
:download:`workout-sessions.mjs <examples/workout-sessions.mjs>` alongside the
CSV and run these commands.

.. code-block:: console

   npm init -y
   npm install 1rmscore@0.1.0 csv-parse@7.0.3
   node workout-sessions.mjs sets.csv

.. literalinclude:: examples/workout-sessions.mjs
   :language: javascript

The script keeps the best work-set estimate for each date and exercise.
Warm-ups are skipped. Output values use the average of Epley and Brzycki,
which makes dates comparable when the same method is applied throughout.
The script reports invalid rows with their CSV record numbers. Estimates
are most useful for lower-rep sets, and a completed single keeps its load.

The sample produces two rows for bench press, estimated at 114.6 kg and
115.2 kg. It also demonstrates mixing pounds and kilograms in one file.

If you have an original Strong or Hevy export and want to inspect the trend
in your browser, use the `1RM Score workout log analyzer
<https://1rmscore.com/workout-log-analyzer/>`_.
