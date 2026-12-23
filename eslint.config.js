import hive from "eslint-config-hive/prettier";

export default [
    {
        ignores: ["dist/**"]
    },
    ...hive,
    {
        rules: {
            "no-unused-vars": [
                "error",
                {
                    args: "none",
                    vars: "all",
                    caughtErrors: "none",
                    ignoreRestSiblings: true
                }
            ]
        }
    }
];
