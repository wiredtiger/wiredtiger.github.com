var arch_disagg_roles =
[
    [ "Leader and follower", "arch-disagg-roles.html#disagg-roles-steady-state", null ],
    [ "Role changes", "arch-disagg-roles.html#disagg-roles-coordination", null ],
    [ "Effects across WiredTiger", "arch-disagg-roles.html#disagg-roles-effects", null ],
    [ "Step-up", "arch-disagg-roles.html#disagg-roles-step-up", null ],
    [ "Step-down", "arch-disagg-roles.html#disagg-roles-step-down", [
      [ "Blocking step-down", "arch-disagg-roles.html#disagg-step-down-blocking", null ],
      [ "Asynchronous step-down", "arch-disagg-roles.html#disagg-step-down-async", null ],
      [ "Write routing", "arch-disagg-roles.html#disagg-step-down-routing", null ],
      [ "Why straddling writers are rolled back", "arch-disagg-roles.html#disagg-step-down-transactions", null ],
      [ "Reads during step-down", "arch-disagg-roles.html#disagg-step-down-reads", null ],
      [ "Schema changes during step-down", "arch-disagg-roles.html#disagg-step-down-schema", null ]
    ] ],
    [ "Asynchronous step-down concurrency model", "arch-disagg-step-down-concurrency.html", [
      [ "The purpose of this document", "arch-disagg-step-down-concurrency.html#autotoc_md20", null ],
      [ "Terminology and scope", "arch-disagg-step-down-concurrency.html#autotoc_md21", null ],
      [ "Ordering during the step-down reconfiguration", "arch-disagg-step-down-concurrency.html#autotoc_md22", null ],
      [ "Eviction synchronization", "arch-disagg-step-down-concurrency.html#autotoc_md23", null ],
      [ "Schema operations", "arch-disagg-step-down-concurrency.html#autotoc_md24", null ],
      [ "Goal: uninterrupted write availability during the concluding checkpoint", "arch-disagg-step-down-concurrency.html#autotoc_md25", [
        [ "Problem: the concluding checkpoint cannot wait for every ongoing transaction to finish normally", "arch-disagg-step-down-concurrency.html#autotoc_md26", [
          [ "Solution: roll back straddling writers at the locked commit-time check", "arch-disagg-step-down-concurrency.html#autotoc_md27", null ]
        ] ],
        [ "Problem: stable-table content above N is not accessible in the checkpointed view", "arch-disagg-step-down-concurrency.html#autotoc_md28", [
          [ "Solution: retain post-N writes in the ingest table", "arch-disagg-step-down-concurrency.html#autotoc_md29", null ]
        ] ],
        [ "Problem: the legacy mode requires cross-table write conflict detection", "arch-disagg-step-down-concurrency.html#autotoc_md30", [
          [ "Solution: mirror writes or check for conflicts across both tables", "arch-disagg-step-down-concurrency.html#autotoc_md31", null ]
        ] ]
      ] ],
      [ "Goal: uninterrupted read availability throughout step-down", "arch-disagg-step-down-concurrency.html#autotoc_md32", [
        [ "Read transaction routing", "arch-disagg-step-down-concurrency.html#autotoc_md33", [
          [ "Read transactions beginning \"before\" the step-down timestamp was set", "arch-disagg-step-down-concurrency.html#autotoc_md34", null ],
          [ "Read transactions beginning with the step-down timestamp set", "arch-disagg-step-down-concurrency.html#autotoc_md35", null ],
          [ "Read transactions beginning in the follower role", "arch-disagg-step-down-concurrency.html#autotoc_md36", null ]
        ] ],
        [ "Problem: snapshot isolation does not hold across different stable views", "arch-disagg-step-down-concurrency.html#autotoc_md37", [
          [ "Solution: preserve timestamped reads and roll back incompatible snapshots", "arch-disagg-step-down-concurrency.html#autotoc_md38", null ]
        ] ],
        [ "Problem: a table created during step-down has no stable constituent", "arch-disagg-step-down-concurrency.html#autotoc_md39", [
          [ "Solution: skip absent stable tables and order fresh opens with reconfiguration", "arch-disagg-step-down-concurrency.html#autotoc_md40", null ]
        ] ],
        [ "Problem: a live stable-table open can race with reconfiguration", "arch-disagg-step-down-concurrency.html#autotoc_md41", [
          [ "Solution: retry the stable table open when the race is detected", "arch-disagg-step-down-concurrency.html#autotoc_md42", null ]
        ] ]
      ] ]
    ] ]
];